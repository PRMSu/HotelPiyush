// const express=require("express");
// const app=express();
// const mongoose=require("mongoose");
// const Listing=require("./models/listing.js");
// const path=require("path");

// const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";

// main()
//     .then(()=>{
//         console.log("connected to DB");
//     })
//     .catch((err)=>{
//         console.log(err);
//     });
//     async function main() {
//         await mongoose.connect(MONGO_URL);
        
//     }

//     app.set("view engine","ejs");
//     app.set("views",path.join(__dirname,"views"));

// app.get("/",(req,res)=>{
//     res.send("Hi ,I am root");
// });
// app.get("/listings",async(req,res)=>{
//     const alllistings=await Listing.find({});
//     res.render("/listings/index.ejs",{alllistings});
// });

// // app. get("/testListing", async(req,res)=>{
// //     let sampleListing=new Listing({
// //         title:"MY new VILLA",
// //         description:"BY the beach",
// //         price:1200,
// //         location:"Calangte,goa",
// //         country:"india",
    
//     // });
// //      await sampleListing.save();
// //      console.log("sample was saved");
// //      res.send("succesfull testing");
// // });

// app.listen(8080, ()=>{
//     console.log("server is litening to port 8080")
// });


// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const Listing = require("./models/listing.js");
// const path = require("path");

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// main()
//   .then(() => {
//     console.log("Connected to DB");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// async function main() {
//   await mongoose.connect(MONGO_URL);
// }

// // Set EJS as the view engine
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// app.get("/", (req, res) => {
//   res.send("Hi, I am root");
// });

// app.get("/listings", async (req, res) => {
//   const alllistings = await Listing.find({});
//   // Corrected line: remove leading slash and optional to remove .ejs
//   res.render("listings/index", { alllistings });
// });

// app.listen(8080, () => {
//   console.log("Server is listening on port 8080");
// });


// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const Listing = require("./models/listing.js");
// const path = require("path");

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// main()
//   .then(() => {
//     console.log("Connected to DB");
//   })
//   .catch((err) => {
//     console.log(err);
//   });

// async function main() {
//   await mongoose.connect(MONGO_URL);
// }

// // Setting up EJS
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));
// app.use(express.urlencoded({extended: true}));

// // Route to show all listings(Index Route)
// app.get("/listings", async (req, res) => {
//   try {
//     const allListings = await Listing.find({});
//     res.render("listings/index", { allListings });
//   } catch (err) {
//     console.log(err);
//     res.send("Error fetching listings");
//   }
// });
// //New Route
// app.get("/listings/new",(req,res)=>{
//     res.render("listings/new.ejs");

// })

// //Show Route
// app.get("/listings/:id",async (req,res)=>{
//     let {id}=req.params;
//     const listing = await Listing.findById(id);
//     res.render("listings/show.ejs",{listing});
// });

// //create route
// app.post("/listings", async(req,res)=>{
//     const newListing= new Listing(req.body.listing);
//     await newListing.save();
//     res.redirect("/listings");    
// }); 


// app.listen(8080, () => {
//   console.log("Server is running on port 8080");
// });

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const path = require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

// Setting up EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));
// Route to show all listings (Index Route)
app.get("/listings", async (req, res) => {
  try {
    const allListings = await Listing.find({});
    res.render("listings/index", { allListings });
  } catch (err) {
    console.log(err);
    res.send("Error fetching listings");
  }
});

// New Route
app.get("/listings/new", (req, res) => {
  res.render("listings/new.ejs");
});

// Show Route
app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/show.ejs", { listing });
});

// Create Route
app.post("/listings", async (req, res) => {
  try {
    const newListing = new Listing(req.body); // ✅ use flat req.body
    await newListing.save();
    res.redirect("/listings");
  } catch (err) {
    console.log(err);
    res.send("Error creating listing: " + err.message);
  }
});

//Edit Route
app.get("/listings/:id/edit",async(req,res)=>{
    let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit.ejs",{listing});

});

//Update Route
app.put("/listings/:id", async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect(`/listings/${id}`);

});
//Delete Route
app.delete("/listings/:id",async(req,res)=>{
    let{id}=req.params;
    let deleteListing=await Listing.findByIdAndDelete(id);
    console.log(deleteListing);
    res.redirect("/listings");
}) 


app.listen(8080, () => {
  console.log("Server is running on port 8080");
});


