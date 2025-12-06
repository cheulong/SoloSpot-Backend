import express from "express";

const app = express();

const PORT = process.env.PORT || 5000;

app.get('/health', (req, res)=> {
  return res.send('Place Server is healthy.')
})

app.listen(PORT, () => {
  console.log(`This app is listening on port ${PORT}`);
  
})

