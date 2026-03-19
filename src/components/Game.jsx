import React, { useState, useEffect } from "react";
import Header from "./Header";
import Entity from "./Entity";
import Log from "./Log";
import GameOver from "./GameOver";

// ----------------------------------------------------------------------------------------------------------
// HELPER FUNCTIONS
// ----------------------------------------------------------------------------------------------------------

// Generate a random values in the range {min, max}
function getRandomValue(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Create an attack log
function createLogAttack(isPlayer, damage) {
  return {
    isPlayer: isPlayer,
    isDamage: true,
    text: ` takes ${damage} damages`,
  };
}

// Create a healing log
function createLogHeal(healing) {
  return {
    isPlayer: true,
    isDamage: false,
    text: ` heal ${healing} life points`,
  };
}

function Game() {
  // ----------------------------------------------------------------------------------------------------------
  // STATES & VARIABLES
  // ----------------------------------------------------------------------------------------------------------
  const [playerHealth, setPlayerHealth] = useState(100);
  const [monsterHealth, setMonsterHealth] = useState(100);
  const [currentRound, setCurrentRound] = useState(0);
  const [logs, setLogs] = useState([]);
  const [winner, setWinner] = useState(null);

  // Computed value: Special attack available every 3 rounds [cite: 4, 13]
  const specialAvailable = currentRound > 0 && currentRound % 3 === 0;

  // Check win/loss conditions [cite: 12, 19]
  useEffect(() => {
    if (playerHealth <= 0 && monsterHealth <= 0) setWinner("It's a draw!");
    else if (playerHealth <= 0) setWinner("Monster wins!");
    else if (monsterHealth <= 0) setWinner("Player wins!");
  }, [playerHealth, monsterHealth]);

  const addLog = (log) => setLogs((prev) => [log, ...prev]);

  const monsterAttack = () => {
    const damage = getRandomValue(8, 15);
    setPlayerHealth((prev) => Math.max(prev - damage, 0));
    addLog(createLogAttack(false, damage));
  };

  const handleAttack = () => {
    const damage = getRandomValue(5, 12); // Spec: 5-12
    setMonsterHealth((prev) => Math.max(prev - damage, 0));
    addLog(createLogAttack(true, damage));
    monsterAttack();
    setCurrentRound((prev) => prev + 1);
  };

  const handleSpecialAttack = () => {
    const damage = getRandomValue(10, 25); // Spec: Higher damage
    setMonsterHealth((prev) => Math.max(prev - damage, 0));
    addLog(createLogAttack(true, damage));
    monsterAttack();
    setCurrentRound((prev) => prev + 1);
  };

  const handleHeal = () => {
    const heal = getRandomValue(8, 20);
    setPlayerHealth((prev) => Math.min(prev + heal, 100));
    addLog(createLogHeal(heal));
    monsterAttack();
    setCurrentRound((prev) => prev + 1);
  };

  const resetGame = () => {
    setPlayerHealth(100);
    setMonsterHealth(100);
    setWinner(null);
    setLogs([]);
    setCurrentRound(0);
  };

  return (
    <>
      <Header />
      <Entity entityName="Monster" entityHealth={monsterHealth} />
      <Entity entityName="Player" entityHealth={playerHealth} />

      {winner && <GameOver title={winner} restartGame={resetGame} />}

      {!winner && (
        <section id="controls" className="container">
          <button onClick={handleAttack}>ATTACK</button>
          <button onClick={handleSpecialAttack} disabled={!specialAvailable}>
            SPECIAL ATTACK
          </button>
          <button onClick={handleHeal}>HEAL</button>
          <button onClick={() => setPlayerHealth(0)}>KILL YOURSELF</button>
        </section>
      )}

      <Log logs={logs} />
    </>
  );
}

export default Game;
