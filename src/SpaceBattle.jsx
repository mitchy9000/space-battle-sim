import React, { useState } from "react";


function SpaceBattle({ minDamage = 5, maxDamage = 20 }) {
  const [playerHealth, setPlayerHealth] = useState(100);
  const [enemyHealth, setEnemyHealth] = useState(100);
  const [gameStatus, setGameStatus] = useState("active");

  const getRandomDamage = () =>
    Math.floor(Math.random() * (maxDamage - minDamage + 1)) + minDamage;

  const handleFire = () => {
    const playerDamage = getRandomDamage();
    const enemyDamage = getRandomDamage();

    const newPlayerHealth = Math.max(playerHealth - enemyDamage, 0);
    const newEnemyHealth = Math.max(enemyHealth - playerDamage, 0);

    setPlayerHealth(newPlayerHealth);
    setEnemyHealth(newEnemyHealth);

    if (newPlayerHealth === 0 && newEnemyHealth === 0) {
      setGameStatus("draw");
    } else if (newEnemyHealth === 0) {
      setGameStatus("win");
    } else if (newPlayerHealth === 0) {
      setGameStatus("loss");
    }
  };

  const handleRestart = () => {
    setPlayerHealth(100);
    setEnemyHealth(100);
    setGameStatus("active");
  };

  const renderMessage = () => {
    if (gameStatus === "win") return "🎉 You won the battle!";
    if (gameStatus === "loss") return "💀 You were defeated!";
    if (gameStatus === "draw") return "🤝 It's a draw!";
    return null;
  };

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>🚀 Space Battle Simulator</h1>

      <p>❤️ Player Health: {playerHealth}</p>
      <p>👾 Enemy Health: {enemyHealth}</p>

      {gameStatus !== "active" && <h2>{renderMessage()}</h2>}

      {gameStatus === "active" ? (
        <button onClick={handleFire}>🔥 Fire</button>
      ) : (
        <button onClick={handleRestart}>🔄 Restart</button>
      )}
    </div>
  );
}

export default SpaceBattle;
