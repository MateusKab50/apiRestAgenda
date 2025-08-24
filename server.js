import app from './app';
const port = 3002;
app.listen(port, ()=>{
  console.log();
  console.log(`Escutando nan porta ${port}`);
  console.log(`http://localhost:${port}`);
})
