import express from 'express'
const app = express()
const port = 3000
import mongoose from 'mongoose';
import productRoutes from "./routes/ProductRoutes.js"


app.use(express.json());

await connecttodb();

app.get('/test', (req, res) => {
  res.send('test route')
});
app.use("/api/products", productRoutes);

mongoose.connection.on('connected', () => app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
);
mongoose.connection.on('error', (err) => console.log(err));

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})