# Rock Paper Scissors

A simple Rock Paper Scissors game built with HTML and JavaScript as part of [The Odin Project](https://www.theodinproject.com/).

## Features

- Play against a computer opponent.
- Computer randomly selects rock, paper, or scissors.
- Enter your choice using a browser prompt.
- Play five rounds per game.
- Track human and computer scores.
- Display the winner at the end of the game.
- Show dynamic messages for each round.

```mermaid
flowchart TD
    Start([Start: Call playGame]) --> Init[Set humanScore = 0, computerScore = 0, round = 1]
    Init --> LoopCheck{Is round <= 5?}

    %% Loop Body
    LoopCheck -- Yes --> Human[/getHumanChoice: Prompt & lowercase/]
    Human --> Comp[getComputerChoice: Random 0-2 -> rock/paper/scissors]
    Comp --> RoundStart[Call playRound]

    %% Inside playRound
    RoundStart --> TieCheck{humanChoice === computerChoice?}
    TieCheck -- Yes --> LogTie[Log Tie Message]
    TieCheck -- No --> WinCheck{Human Wins?<br/>rock>scissors, paper>rock, scissors>paper}

    WinCheck -- Yes --> AddHuman[humanScore++ & Log Win]
    WinCheck -- No --> AddComp[computerScore++ & Log Loss]

    %% Loop Increment
    LogTie --> IncRound[round++]
    AddHuman --> IncRound
    AddComp --> IncRound
    IncRound --> LoopCheck

    %% End of Game
    LoopCheck -- No --> GameOver[Log GAME OVER & Final Scores]
    GameOver --> FinalCheck{Compare Scores}
    FinalCheck -- humanScore === computerScore --> Draw[Log Perfect Draw]
    FinalCheck -- humanScore > computerScore --> Champ[Log Human Champion]
    FinalCheck -- humanScore < computerScore --> CompChamp[Log Computer Wins]

    Draw --> End([End])
    Champ --> End
    CompChamp --> End
```

## Technologies

- HTML
- JavaScript

## How to Play

1. Open the project in your browser.
2. Enter `rock`, `paper`, or `scissors` when prompted.
3. Play five rounds against the computer.
4. Check the final scores and see who wins!

## Learning Goals

Practice JavaScript fundamentals, including functions, parameters, return values, conditional statements, loops, scope, and basic DOM-independent browser interaction.

## Project Status

Completed — Console-based version.
