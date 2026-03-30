
const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

router.post("/", async (req,res)=>{
    try{
        const product = new Product(req.body);
        const saved = await product.save();
        res.status(201).json(saved);
    }catch(err){
        res.status(400).json({error:err.message});
    }
});

router.get("/", async (req,res)=>{
    const products = await Product.find();
    res.json(products);
});

router.put("/:id", async (req,res)=>{
    try{
        const updated = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        );
        res.json(updated);
    }catch(err){
        res.status(400).json({error:err.message});
    }
});

router.delete("/:id", async (req,res)=>{
    try{
        await Product.findByIdAndDelete(req.params.id);
        res.json({message:"Deleted successfully"});
    }catch(err){
        res.status(400).json({error:err.message});
    }
});

module.exports = router;
