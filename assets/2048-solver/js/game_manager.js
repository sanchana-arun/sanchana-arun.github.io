function GameManager(size, InputManager, Actuator, StorageManager) {
  this.size           = size; // Size of the grid
  this.inputManager   = new InputManager;
  this.storageManager = new StorageManager;
  this.actuator       = new Actuator;

  this.startTiles     = 2;

  this.inputManager.on("move", this.move.bind(this));
  this.inputManager.on("restart", this.restart.bind(this));
  this.inputManager.on("keepPlaying", this.keepPlaying.bind(this));

  this.setup();
}

// Restart the game
GameManager.prototype.restart = function () {
  this.storageManager.clearGameState();
  this.actuator.continueGame(); // Clear the game won/lost message
  this.setup();
};

// Keep playing after winning (allows going over 2048)
GameManager.prototype.keepPlaying = function () {
  this.keepPlaying = true;
  this.actuator.continueGame(); // Clear the game won/lost message
  this.startAutoPlay();
};

// Return true if the game is lost, or has won and the user hasn't kept playing
GameManager.prototype.isGameTerminated = function () {
  return this.over || (this.won && !this.keepPlaying);
};

// Set up the game
GameManager.prototype.setup = function () {
  if (this.autoPlayInterval) {
    clearInterval(this.autoPlayInterval); //clear any existing autoplay
  }

  var previousState = this.storageManager.getGameState();

  // Reload the game from a previous game if present
  if (previousState) {
    this.grid        = new Grid(previousState.grid.size,
                                previousState.grid.cells); // Reload grid
    this.score       = previousState.score;
    this.over        = previousState.over;
    this.won         = previousState.won;
    this.keepPlaying = previousState.keepPlaying;
  } else {
    this.grid        = new Grid(this.size);
    this.score       = 0;
    this.over        = false;
    this.won         = false;
    this.keepPlaying = false;

    // Add the initial tiles
    this.addStartTiles();
  }

  // Update the actuator
  this.actuate();
  this.startAutoPlay();
};

// Set up the initial tiles to start the game with
GameManager.prototype.addStartTiles = function () {
  for (var i = 0; i < this.startTiles; i++) {
    this.addRandomTile();
  }
};

// Adds a tile in a random position
GameManager.prototype.addRandomTile = function () {
  if (this.grid.cellsAvailable()) {
    var value = Math.random() < 0.9 ? 2 : 4;
    var tile = new Tile(this.grid.randomAvailableCell(), value);

    this.grid.insertTile(tile);
  }
};

// Sends the updated grid to the actuator
GameManager.prototype.actuate = function () {
  if (this.storageManager.getBestScore() < this.score) {
    this.storageManager.setBestScore(this.score);
  }

  // Clear the state when the game is over (game over only, not win)
  if (this.over) {
    this.storageManager.clearGameState();
  } else {
    this.storageManager.setGameState(this.serialize());
  }

  this.actuator.actuate(this.grid, {
    score:      this.score,
    over:       this.over,
    won:        this.won,
    bestScore:  this.storageManager.getBestScore(),
    terminated: this.isGameTerminated()
  });

};

// Represent the current game as an object
GameManager.prototype.serialize = function () {
  return {
    grid:        this.grid.serialize(),
    score:       this.score,
    over:        this.over,
    won:         this.won,
    keepPlaying: this.keepPlaying
  };
};

// Save all tile positions and remove merger info
GameManager.prototype.prepareTiles = function () {
  this.grid.eachCell(function (x, y, tile) {
    if (tile) {
      tile.mergedFrom = null;
      tile.savePosition();
    }
  });
};

// Move a tile and its representation
GameManager.prototype.moveTile = function (tile, cell) {
  this.grid.cells[tile.x][tile.y] = null;
  this.grid.cells[cell.x][cell.y] = tile;
  tile.updatePosition(cell);
};

// Move tiles on the grid in the specified direction
GameManager.prototype.move = function (direction) {
  // 0: up, 1: right, 2: down, 3: left
  var self = this;

  if (this.isGameTerminated()) return; // Don't do anything if the game's over

  var cell, tile;

  var vector     = this.getVector(direction);
  var traversals = this.buildTraversals(vector);
  var moved      = false;

  // Save the current tile positions and remove merger information
  this.prepareTiles();

  // Traverse the grid in the right direction and move tiles
  traversals.x.forEach(function (x) {
    traversals.y.forEach(function (y) {
      cell = { x: x, y: y };
      tile = self.grid.cellContent(cell);

      if (tile) {
        var positions = self.findFarthestPosition(cell, vector);
        var next      = self.grid.cellContent(positions.next);

        // Only one merger per row traversal?
        if (next && next.value === tile.value && !next.mergedFrom) {
          var merged = new Tile(positions.next, tile.value * 2);
          merged.mergedFrom = [tile, next];

          self.grid.insertTile(merged);
          self.grid.removeTile(tile);

          // Converge the two tiles' positions
          tile.updatePosition(positions.next);

          // Update the score
          self.score += merged.value;

          // The mighty 2048 tile
          if (merged.value === 2048) self.won = true;
        } else {
          self.moveTile(tile, positions.farthest);
        }

        if (!self.positionsEqual(cell, tile)) {
          moved = true; // The tile moved from its original cell!
        }
      }
    });
  });

  if (moved) {
    this.addRandomTile();

    if (!this.movesAvailable()) {
      this.over = true; // Game over!
    }

    this.actuate();
  }
};

// //sanchana - start
// GameManager.prototype.simulateMove = function(direction){
//   var moved = false;

//   //cloning the grid cells
//   var clonedCells = [];
//   for (var x = 0; x < this.size; x++) {
//     clonedCells[x] = [];
//     for (var y = 0; y < this.size; y++) {
//       var tile = this.grid.cells[x][y];
//       clonedCells[x][y] = tile ? { x: x, y: y, value: tile.value, mergedFrom: null } : null;
//     }
//   }

//   var vector     = this.getVector(direction);
//   var traversals = this.buildTraversals(vector);
//   var merges     = 0;
//   var points     = 0;

//   //finding the farthest point on the cloned grid
//   var withinBounds = function (cell, size) {
//     return cell.x >= 0 && cell.x < size && cell.y >= 0 && cell.y < size;
//   };

//   var size = this.size;

//   traversals.x.forEach(function (x) {
//     traversals.y.forEach(function (y) {
//       var tile = clonedCells[x][y];
//       if (!tile) return;

//       var previous, cell = { x: x, y: y };
//       do {
//         previous = cell;
//         cell = { x: previous.x + vector.x, y: previous.y + vector.y };
//       } 
//       while(withinBounds(cell, size) && !clonedCells[cell.x][cell.y]);

//       var next = withinBounds(cell, size) ? clonedCells[cell.x][cell.y] : null;

//       if (next && next.value === tile.value && !next.mergedFrom) {
//         var mergedValue = tile.value * 2;

//         clonedCells[cell.x][cell.y] = { x: cell.x, y: cell.y, value: mergedValue, mergedFrom: true };
//         clonedCells[x][y] = null;

//         merges++;
//         points += mergedValue;
//         moved = true;
//       }
//       else{
//         clonedCells[previous.x][previous.y] = tile;
//         if (previous.x !== x || previous.y !== y) {
//           clonedCells[x][y] = null;
//           moved = true;
//         }
//       }
//     });
//   });

//   return { merges: merges, points: points, moved: moved };
// };

// GameManager.prototype.chooseBestDirection = function () {
//   var bestDirection = -1;
//   var bestMerges    = -1;
//   var bestPoints    = -1;
//   var fallbackDirection = -1;

//   for (var direction = 0; direction < 4; direction++) {
//     var result = this.simulateMove(direction);

//     if (fallbackDirection === -1 && result.moved) {
//       fallbackDirection = direction;
//     }

//     if (
//       result.merges > bestMerges ||
//       (result.merges === bestMerges && result.points > bestPoints)
//     ) {
//       bestMerges    = result.merges;
//       bestPoints    = result.points;
//       bestDirection = direction;
//     }
//   }

//   return bestMerges > 0 ? bestDirection : fallbackDirection;
// };


// GameManager.prototype.startAutoPlay = function () {
//   var self = this;
//   this.autoPlayInterval = setInterval(function () {
//     if (self.isGameTerminated()) {
//       clearInterval(self.autoPlayInterval);
//       return;
//     }

//     var direction = self.chooseBestDirection();
//     if (direction !== -1) {
//       self.move(direction);
//     }
//   }, 200); //adjust speed here in ms
// };

// //sanchana - end

//sanchana - start (expectimax)

// snake weight matrix - highest value should stay in top-left corner
GameManager.prototype.snakeWeights = [
  [32768, 16384, 8192, 4096],
  [256,   512,   1024, 2048],
  [128,   64,    32,   16],
  [1,     2,     4,    8]
];


// GameManager.prototype.snakeWeights = [
//   [Math.pow(2,63), Math.pow(2,62), Math.pow(2,61), Math.pow(2,60), Math.pow(2,59), Math.pow(2,58), Math.pow(2,57), Math.pow(2,56)],
//   [Math.pow(2,48), Math.pow(2,49), Math.pow(2,50), Math.pow(2,51), Math.pow(2,52), Math.pow(2,53), Math.pow(2,54), Math.pow(2,55)],
//   [Math.pow(2,47), Math.pow(2,46), Math.pow(2,45), Math.pow(2,44), Math.pow(2,43), Math.pow(2,42), Math.pow(2,41), Math.pow(2,40)],
//   [Math.pow(2,32), Math.pow(2,33), Math.pow(2,34), Math.pow(2,35), Math.pow(2,36), Math.pow(2,37), Math.pow(2,38), Math.pow(2,39)],
//   [Math.pow(2,31), Math.pow(2,30), Math.pow(2,29), Math.pow(2,28), Math.pow(2,27), Math.pow(2,26), Math.pow(2,25), Math.pow(2,24)],
//   [Math.pow(2,16), Math.pow(2,17), Math.pow(2,18), Math.pow(2,19), Math.pow(2,20), Math.pow(2,21), Math.pow(2,22), Math.pow(2,23)],
//   [Math.pow(2,15), Math.pow(2,14), Math.pow(2,13), Math.pow(2,12), Math.pow(2,11), Math.pow(2,10), Math.pow(2,9),  Math.pow(2,8)],
//   [Math.pow(2,0),  Math.pow(2,1),  Math.pow(2,2),  Math.pow(2,3),  Math.pow(2,4),  Math.pow(2,5),  Math.pow(2,6),  Math.pow(2,7)]
// ];


//main heuristic - evaluates how good a board state is
GameManager.prototype.evaluateGrid = function (clonedCells, size) {
  var emptyCells      = 0;
  var snakeScore      = 0;
  var mergeScore      = 0;
  var monotonicScore  = 0;
  var maxTile         = 0;
  var maxPos          = { x: 0, y: 0 };

  for (var x = 0; x < size; x++) {
    for (var y = 0; y < size; y++) {
      var tile = clonedCells[x][y];

      if (!tile) {
        emptyCells++;
      } else {
        snakeScore += tile.value * this.snakeWeights[x][y];

        //track max tile and its position
        if (tile.value > maxTile) {
          maxTile = tile.value;
          maxPos  = { x: x, y: y };
        }

        //merge potential - check right and down neighbors
        if (x + 1 < size && clonedCells[x + 1][y] && clonedCells[x + 1][y].value === tile.value) {
          mergeScore += tile.value;
        }
        if (y + 1 < size && clonedCells[x][y + 1] && clonedCells[x][y + 1].value === tile.value) {
          mergeScore += tile.value;
        }
      }
    }
  }

  //monotonicity - penalize non-ordered rows and columns
  for (var x = 0; x < size; x++) {
    for (var y = 0; y < size - 1; y++) {
      var curr = clonedCells[x][y] ? clonedCells[x][y].value : 0;
      var next = clonedCells[x][y + 1] ? clonedCells[x][y + 1].value : 0;
      if (curr > next) monotonicScore -= (curr - next);
      else             monotonicScore += (next - curr);
    }
  }
  for (var y = 0; y < size; y++) {
    for (var x = 0; x < size - 1; x++) {
      var curr = clonedCells[x][y] ? clonedCells[x][y].value : 0;
      var next = clonedCells[x + 1][y] ? clonedCells[x + 1][y].value : 0;
      if (curr > next) monotonicScore -= (curr - next);
      else             monotonicScore += (next - curr);
    }
  }

  //reward if max tile is in top-left corner
  var cornerBonus = (maxPos.x === 0 && maxPos.y === 0) ? maxTile * 3 : 0;

  return (emptyCells    * 270)  +
         (snakeScore    * 1)    +
         (mergeScore    * 700)  +
         (monotonicScore * 47)  +
         (cornerBonus);
};

//clone the grid cells
GameManager.prototype.cloneGrid = function (clonedCells, size) {
  var newCells = [];
  for (var x = 0; x < size; x++) {
    newCells[x] = [];
    for (var y = 0; y < size; y++) {
      var tile = clonedCells[x][y];
      newCells[x][y] = tile ? { x: x, y: y, value: tile.value, mergedFrom: null } : null;
    }
  }
  return newCells;
};

//simulate a move on a cloned grid
GameManager.prototype.simulateMoveOnGrid = function (clonedCells, direction, size) {
  var vector     = this.getVector(direction);
  var traversals = this.buildTraversals(vector);
  var merges     = 0;
  var points     = 0;
  var moved      = false;

  var withinBounds = function (cell) {
    return cell.x >= 0 && cell.x < size && cell.y >= 0 && cell.y < size;
  };

  traversals.x.forEach(function (x) {
    traversals.y.forEach(function (y) {
      var tile = clonedCells[x][y];
      if (!tile) return;

      var previous, cell = { x: x, y: y };
      do {
        previous = cell;
        cell = { x: previous.x + vector.x, y: previous.y + vector.y };
      } while (withinBounds(cell) && !clonedCells[cell.x][cell.y]);

      var next = withinBounds(cell) ? clonedCells[cell.x][cell.y] : null;

      if (next && next.value === tile.value && !next.mergedFrom) {
        var mergedValue = tile.value * 2;
        clonedCells[cell.x][cell.y] = { x: cell.x, y: cell.y, value: mergedValue, mergedFrom: true };
        clonedCells[x][y] = null;
        merges++;
        points += mergedValue;
        moved = true;
      } else {
        clonedCells[previous.x][previous.y] = tile;
        if (previous.x !== x || previous.y !== y) {
          clonedCells[x][y] = null;
          moved = true;
        }
      }
    });
  });

  return { cells: clonedCells, merges: merges, points: points, moved: moved };
};

//choosing the best direction
GameManager.prototype.expectimaxMax = function (clonedCells, depth, size) {
  if (depth === 0) {
    return this.evaluateGrid(clonedCells, size);
  }

  var bestScore = -Infinity;

  for (var direction = 0; direction < 4; direction++) {
    var newCells = this.cloneGrid(clonedCells, size);
    var result   = this.simulateMoveOnGrid(newCells, direction, size);

    if (!result.moved) continue;
    var score = this.expectimaxChance(result.cells, depth - 1, size);
    if (score > bestScore) bestScore = score;
  }

  return bestScore === -Infinity ? -999999 : bestScore;
};

GameManager.prototype.expectimaxChance = function (clonedCells, depth, size) {
  if (depth === 0) {
    return this.evaluateGrid(clonedCells, size);
  }

  var emptyCells = [];
  for (var x = 0; x < size; x++) {
    for (var y = 0; y < size; y++) {
      if (!clonedCells[x][y]) emptyCells.push({ x: x, y: y });
    }
  }

  if (emptyCells.length === 0) {
    return this.expectimaxMax(clonedCells, depth, size);
  }

  var cellsToConsider = emptyCells.length > 6 ? emptyCells.slice(0, 6) : emptyCells;

  var totalScore = 0;

  for (var i = 0; i < cellsToConsider.length; i++) {
    var pos = cellsToConsider[i];

    var cellsWith2 = this.cloneGrid(clonedCells, size);
    cellsWith2[pos.x][pos.y] = { x: pos.x, y: pos.y, value: 2, mergedFrom: null };
    totalScore += 0.9 * this.expectimaxMax(cellsWith2, depth - 1, size);

    var cellsWith4 = this.cloneGrid(clonedCells, size);
    cellsWith4[pos.x][pos.y] = { x: pos.x, y: pos.y, value: 4, mergedFrom: null };
    totalScore += 0.1 * this.expectimaxMax(cellsWith4, depth - 1, size);
  }

  return totalScore / cellsToConsider.length;
};

GameManager.prototype.chooseBestDirection = function () {
  var size      = this.size;
  var bestDirection = -1;
  var bestScore     = -Infinity;

  var currentCells = [];
  for (var x = 0; x < size; x++) {
    currentCells[x] = [];
    for (var y = 0; y < size; y++) {
      var tile = this.grid.cells[x][y];
      currentCells[x][y] = tile ? { x: x, y: y, value: tile.value, mergedFrom: null } : null;
    }
  }

  var depth = 4;

  for (var direction = 0; direction < 4; direction++) {
    var newCells = this.cloneGrid(currentCells, size);
    var result   = this.simulateMoveOnGrid(newCells, direction, size);

    if (!result.moved) continue;

    var score = this.expectimaxChance(result.cells, depth - 1, size);
    if (score > bestScore) {
      bestScore     = score;
      bestDirection = direction;
    }
  }

  return bestDirection;
};

GameManager.prototype.startAutoPlay = function () {
  var self = this;
  if (this.autoPlayInterval) clearInterval(this.autoPlayInterval);

  this.autoPlayInterval = setInterval(function () {
    if (self.isGameTerminated()) {
      clearInterval(self.autoPlayInterval);
      return;
    }
    var direction = self.chooseBestDirection();
    if (direction !== -1) self.move(direction);
  }, 500);
};

//sanchana - end (expectimax)


// Get the vector representing the chosen direction
GameManager.prototype.getVector = function (direction) {
  // Vectors representing tile movement
  var map = {
    0: { x: 0,  y: -1 }, // Up
    1: { x: 1,  y: 0 },  // Right
    2: { x: 0,  y: 1 },  // Down
    3: { x: -1, y: 0 }   // Left
  };

  return map[direction];
};

// Build a list of positions to traverse in the right order
GameManager.prototype.buildTraversals = function (vector) {
  var traversals = { x: [], y: [] };

  for (var pos = 0; pos < this.size; pos++) {
    traversals.x.push(pos);
    traversals.y.push(pos);
  }

  // Always traverse from the farthest cell in the chosen direction
  if (vector.x === 1) traversals.x = traversals.x.reverse();
  if (vector.y === 1) traversals.y = traversals.y.reverse();

  return traversals;
};

GameManager.prototype.findFarthestPosition = function (cell, vector) {
  var previous;

  // Progress towards the vector direction until an obstacle is found
  do {
    previous = cell;
    cell     = { x: previous.x + vector.x, y: previous.y + vector.y };
  } while (this.grid.withinBounds(cell) &&
           this.grid.cellAvailable(cell));

  return {
    farthest: previous,
    next: cell // Used to check if a merge is required
  };
};

GameManager.prototype.movesAvailable = function () {
  return this.grid.cellsAvailable() || this.tileMatchesAvailable();
};

// Check for available matches between tiles (more expensive check)
GameManager.prototype.tileMatchesAvailable = function () {
  var self = this;

  var tile;

  for (var x = 0; x < this.size; x++) {
    for (var y = 0; y < this.size; y++) {
      tile = this.grid.cellContent({ x: x, y: y });

      if (tile) {
        for (var direction = 0; direction < 4; direction++) {
          var vector = self.getVector(direction);
          var cell   = { x: x + vector.x, y: y + vector.y };

          var other  = self.grid.cellContent(cell);

          if (other && other.value === tile.value) {
            return true; // These two tiles can be merged
          }
        }
      }
    }
  }

  return false;
};

GameManager.prototype.positionsEqual = function (first, second) {
  return first.x === second.x && first.y === second.y;
};
