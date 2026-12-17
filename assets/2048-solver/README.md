# 2048 Solver
This is a fork of [gabrielecirulli/2048](https://github.com/gabrielecirulli/2048).
I added a simulation that plays the game automatically using the Expectimax algorithm after an initial attempt at a greedy approach.

It is implemented entirely in ```js/game_manager.js``` and does not touch any other game files.

## Results
 
The simulation reaches **2048** and has reached **4096** in testing.

<p align="center">
  <img src="screenshots/2048_win.jpeg" alt="2048 win screenshot"/>
</p>

<p align="center">
  <img src="screenshots/4096_game_over.jpeg" alt="4096 game over screenshot"/>
</p>