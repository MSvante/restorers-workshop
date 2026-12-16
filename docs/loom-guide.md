# How to solve The Loom

In The Loom you push a whole row sideways or a whole column up or down, and what leaves one
edge comes back in at the other. This method was run in a simulation on every grid size in
the game, 3 to 7 tiles wide (300 random scrambles each), and solved all of them.

## The idea

Solve from the top, one row at a time, left to right. Leave the bottom row for last. Finished
rows stay finished, because every trick below puts back what it borrows.

## Before you start: try undoing

The first Loom puzzle is scrambled with only 4 pushes. Look for one row or column where the
tiles are right but shifted. Pushing it back often solves half the picture. Use the method
below when that stops working.

## Part 1: every row except the bottom one

Pick the next empty place: the top row first, left to right. Find the tile that belongs
there. One of three cases applies.

**Case A: the tile is in a lower row, in another column.** Three pushes:

1. Push the place's column **down** until the place is level with the tile.
2. Push the tile's row **sideways** until the tile is in that column.
3. Push the column back **up** the same number of steps.

**Case B: the tile is in a lower row, but directly below its place.** Push the tile's row
one step sideways. Now it is case A.

**Case C: the tile is in the same row as its place, further right.**

1. Push the tile's column **down** one.
2. Push the row below one step **sideways**.
3. Push the column back **up** one.

The tile is now one row lower, so it is case A.

Repeat until only the bottom row is wrong.

## Part 2: the bottom row

First push the bottom row sideways until its leftmost tile is right.

Then work left to right with one trick of 7 pushes. Choose a column, and do:

1. Column **down** one
2. Bottom row **right** one
3. Column **up** one
4. Bottom row **right** one
5. Column **down** one
6. Bottom row **left** two
7. Column **up** one

**What it does:** only three bottom tiles move. The tile under your column and its left
neighbour each move one place left. The tile two places to the left jumps to under your
column. Everything else ends where it was.

**How to use it:** find the tile that belongs in the next empty place.

- If it is two or more places to the right of its place, choose **its own column**. It moves
  one place left. Repeat.
- If it is directly right of its place, choose the column **one to the right of it**. This
  keeps finished tiles out of the trick.

## The ending: two tiles swapped

About half the time, everything is right except the last two tiles of the bottom row, which
have swapped places. The trick cannot fix this by itself. What to do depends on the width.

- **4 or 6 tiles wide:** push the bottom row one step right. Then do the 7-push trick again,
  starting from the **leftmost** place. Do not push the row back first: the leftmost tile is
  wrong now too, and that is what makes it work.
- **3 tiles wide:** push the bottom row one step left. Now the middle tile is right and the two
  outer ones are swapped. Then do these 9 pushes:
  1. Left column **down** one
  2. Bottom row **right** one
  3. Left column **down** one
  4. Bottom row **left** one
  5. Steps 1 to 4 once more
  6. Left column **down** one
- **5 or 7 tiles wide:** push the last column down one step, then do part 1 and part 2 again.
  Only a few tiles have moved, so it goes quickly. On a grid 5 wide and 3 or 5 tall this ending
  never happens.

## When you are lost

The Hint always shows a push that leads home. It undoes the pushes made so far, the newest
first. So it is most useful early, before you have made many pushes of your own.
