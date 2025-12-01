const express = require("express");
const axios = require("axios");
const app = express();
const PORT = 4000;

// serve static html
app.use(express.static("public"));

app.get("/products", async (req, res) => {
  try {
    const url = "https://services.odata.org/northwind/northwind.svc/Products?$format=json";

    const response = await axios.get(url);

    // extract clean JSON
    const data = response.data.value;

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching Northwind OData");
  }
});

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
