const [,,CUR] = process.argv;
if (!CUR) {
  console.log('Uso: node index.js ARS');
  process.exit(1);
}

fetch('https://api.exchangerate.fun/latest?base=USD')
  .then(r => r.json())
  .then(j => console.log(`1 USD = ${j.rates?.[CUR] ?? 'N/D'} ${CUR}`))
  .catch(e => console.error('Error:', e.message));
