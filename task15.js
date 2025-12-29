function howManyTimes(time1, time2) {
  const start = new Date(time1);
  const end = new Date(time2);
  
  let totalStrikes = 0;
  
  // Перебираем каждую секунду
  for (let t = new Date(start); t < end; t.setSeconds(t.getSeconds() + 1)) {
    const seconds = t.getSeconds();
    const minutes = t.getMinutes();
    const hours = t.getHours();
    
    // Удар в начале часа (минуты 0, секунды 0)
    if (minutes === 0 && seconds === 0) {
      // Добавляем все удары этого часа, но только те, которые попадают в интервал
      const hour12 = hours % 12 === 0 ? 12 : hours % 12;
      
      // Считаем, сколько ударов из hour12 попадает в интервал
      const strikesInThisHour = Math.min(hour12, Math.floor((end - t) / 1000));
      totalStrikes += strikesInThisHour;
      
      // Пропускаем оставшиеся секунды этого часа (уже учтены)
      t.setSeconds(t.getSeconds() + strikesInThisHour - 1);
    }
    // Удар в полчаса (минуты 30, секунды 0)
    else if (minutes === 30 && seconds === 0) {
      // Проверяем, что этот удар попадает в интервал
      if (t < end) {
        totalStrikes += 1;
      }
    }
  }
  
  return totalStrikes;
}
function howManyTimes(time1, time2) {
  const start = new Date(time1);
  const end = new Date(time2);
  
  let totalStrikes = 0;
  
  // Перебираем каждую секунду
  for (let t = new Date(start); t < end; t.setSeconds(t.getSeconds() + 1)) {
    const seconds = t.getSeconds();
    const minutes = t.getMinutes();
    const hours = t.getHours();
    
    // Удар в начале часа (минуты 0, секунды 0)
    if (minutes === 0 && seconds === 0) {
      // Добавляем все удары этого часа, но только те, которые попадают в интервал
      const hour12 = hours % 12 === 0 ? 12 : hours % 12;
      
      // Считаем, сколько ударов из hour12 попадает в интервал
      const strikesInThisHour = Math.min(hour12, Math.floor((end - t) / 1000));
      totalStrikes += strikesInThisHour;
      
      // Пропускаем оставшиеся секунды этого часа (уже учтены)
      t.setSeconds(t.getSeconds() + strikesInThisHour - 1);
    }
    // Удар в полчаса (минуты 30, секунды 0)
    else if (minutes === 30 && seconds === 0) {
      // Проверяем, что этот удар попадает в интервал
      if (t < end) {
        totalStrikes += 1;
      }
    }
  }
  
  return totalStrikes;
}