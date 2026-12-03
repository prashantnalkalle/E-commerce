const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const app = express()
app.use(cors())
app.use(express.json())
require('dotenv').config()
const Port = process.env.PORT || 3000
async function startServer() {
    try{
        if(!process.env.MONGODB_URI) {
            throw new Error('Mongodb url missing!!')
        }

        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: 'Flipcart'
        });
        console.log('MongoDb connected!!')
        console.log('Database:', mongoose.connection.name);

        app.listen(Port,() =>{
            console.log(`Server Is listning on port ${Port}`)
        })
    }
    catch(err) {
      console.log('Server Startup Error',err.message)
      

    }
}
startServer()

const productSchema = new mongoose.Schema({
    uniq_id: {
        type: String,
        required: true
    },
    crawl_timestamp: {
        type: String
    },
    product_url: {
        type: String
    },
    product_name: {
        type: String,
        required: true
    },
    product_category_tree: {
        type: [String],
        default: []
    },
    pid: {
        type: String
    },
    retail_price: {
        type: Number
    },
    discounted_price: {
        type: Number
    },
    image: {
        type: [String],
        default: []
    },
    is_FK_Advantage_product: {
        type: Boolean,
        default: false
    },
    description: {
        type: String,
        required:true
    },
    product_rating: {
        type: String,
        required:true
    },
    overall_rating: {
        type: String,
        required:true
    },
    brand: {
        type: String,
        required:true
    },
    product_specifications: [{
        key: {
            type: String
        },
        value: {
            type: String
        }
    }]  
});

const productModel = mongoose.model(
    'Product',
    productSchema,
    'flipcard-data'
)

app.get('/api/products',async(req,res) =>{
    try{
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 26
        const skip = (page-1)*limit
        let products = await productModel.find().skip(skip).limit(limit)
        res.status(200).json({
            message:'Products data fetched',
            count:products.length,
            product:products
        })

    }
    catch(err) {
        res.status(500).json({
            message:'Internal Server Error',
            error:err
        })

    }
})

app.get('/api/products/search',async(req,res) =>{
    try{
        let keyword = req.query.keyword || ''

        const page = Number(req.query.page) || 1;

        const limit = Number(req.query.limit) || 26

        const skip = (page-1)*limit

        const product = await productModel.find(
            {
                $or: [
                { product_name: { $regex: keyword, $options: 'i' } },
                { description: { $regex: keyword, $options: 'i' } },
                { brand: { $regex: keyword, $options: 'i' } },
                { product_category_tree: { $regex: keyword, $options: 'i' } },
                { 'product_specifications.key': { $regex: keyword, $options: 'i' } },
                { 'product_specifications.value': { $regex: keyword, $options: 'i' } },
                { pid: { $regex: keyword, $options: 'i' } }
            ]
            }).skip(skip).limit(limit)


            if(product.length === 0) {
                return res.status(404).json({
                    message:'Product Not Found'
                })
            }

            res.status(200).json({
                message:'Product data fetched',
                count:product.length,
                product:product
            })

    }
    catch(err) {

        res.status(500).json({
            message:'Internal Server Error',
            err:err.message
        })

    }

})

app.get('/api/products/filter',async (req,res) =>{
    try{
        let {
            category,
            brand,
            maxprice,
            minprice,
            keyword
        } = req.query || ''


        const page = Number(req.query.page) || 1;

        const limit = Number(req.query.limit) || 26

        const skip = (page-1)*limit

        let filter ={}

        if(category){
            filter.product_category_tree = {
                $regex:category,
                $options:'i'
            }
        }

        if(brand) {
            filter.brand = {
                $regex:brand,
                $options:'i'
            }
        }

        if(minprice || maxprice) {
            filter.retail_price = {}


            if(minprice) {
                filter.retail_price.$gte = Number(minprice)
            }

            if(maxprice) {
                filter.retail_price.$lte = Number(maxprice)
            }



        }


        if (keyword) {
            filter.$or = [
                { product_name: { $regex: keyword, $options: 'i' } },
                { description: { $regex: keyword, $options: 'i' } },
                { brand: { $regex: keyword, $options: 'i' } }
            ];
        }



        const products = await productModel.find(filter).skip(skip).limit(limit)

        if(products.length === 0) {
            return res.status(404).json({
                message:'Product data not found',
            
            })
        }


        res.status(200).json({
            message:'Product Data Fetched',
            count:products.length,
            product:products
        })

    }
    catch(err) {

        return res.status(500).json({
            message:'Internal Server Error',
            err:err.message
        })

    }
})

app.get('/api/products/sort',async(req,res) =>{
    try{

        const page = Number(req.query.page) || 1;

        const limit = Number(req.query.limit) || 26

        const skip = (page-1)*limit
        let {sortBy,order} = req.query

        let sortingoption ={}
        if(sortBy === 'price') {
            sortingoption.retail_price = order==='desc'?-1:1;
        }else if(sortBy === 'name') {
            sortingoption.product_name = order ==='desc'?-1:1;
        } else if(sortBy === 'rating') {
            sortingoption.overall_rating = order ==='desc'?-1:1;
        } else if(sortBy === 'date'){
            sortingoption.crawl_timestamp = order === 'desc'?-1:1;
        } else {
            return res.status(400).json({
                message:'Invalid Sort field'
            })
        }


        let products = await productModel.find().sort(sortingoption).skip(skip).limit(26)

        
        res.status(200).json({
            message:"Products data fetched",
            product:products
        })
    }
    catch(err) {
        res.status(500).json({
            message:'Internal Server Error',
            err:err.message
        })
    }
})

app.get('/api/products/:id',async(req,res) =>{
    try{

        let id = req.params.id

        let product = await productModel.findById(id)


        if(!product) {
            return res.status(404).json({
                message:'Product Not Found'
            })
        }


        res.status(200).json({
            message:'Product Data Fetched',
            product:product
        })

    }
    catch(err){
        
        if(err.name ==='CastError') {
          return  res.status(400).json({
                message:'Cast Error',
                err:err.message
            })
        }

        res.status(500).json({
            message:'Internal Server Error',
            err:err.message
        })


    }
})

app.post('/api/products',async(req,res) =>{
    try{
        let body = req.body
        
        let product = await productModel.create(body)

        
        res.status(201).json({
            message:'New Product Created!!',
            product:product
        })
    }
    catch(err) {

        if(err.name === 'ValidationError') {
           return res.status(400).json({
             message:'Validation Error',
             err : err.message
           })
        }


        res.status(500).json({
            message:'Internal Server Error',
            err:err.message
        })
    }
})

app.put('/api/products/:id',async(req,res) =>{
    try{
        let id = req.params.id
        let body = req.body

        let product = await productModel.findByIdAndUpdate(id,body,{
        new: true,
        runValidators: true
        })

        if(!product) {
            return res.status(404).json({
                message:'Product Not Found!!'
            })

        }


        res.status(200).json({
            message:`Product with Id ${id} is Updated !!`,
            product:product
        })
    }
    catch(err) {
        if(err.name === 'CastError') {
            return res.status(400).json({
                message:'Cast Error',
                err:err.message
            })
        }

        if(err.name === 'ValidationError') {
            return res.status(400).json({
                message:'Validation Error',
                err:err.message
            })
        }


        res.status(500).json({
            message:'Internal Server Error',
            err:err.message
        })
    }
})

app.patch('/api/products/:id',async(req,res) =>{
    try{
        let id = req.params.id
        let body = req.body

        let product = await productModel.findByIdAndUpdate(id,body,{new: true,runValidators: true})

        if(!product) {
            return res.status(404).json({
                message:'Product Not Found!!'
            })

        }


        res.status(200).json({
            message:`Product with Id ${id} is Updated !!`,
            product:product
        })
    }
    catch(err) {
        if(err.name === 'CastError') {
            return res.status(400).json({
                message:'Cast Error',
                err:err.message
            })
        }

        if(err.name === 'ValidationError') {
            return res.status(400).json({
                message:'Validation Error',
                err:err.message
            })
        }


        res.status(500).json({
            message:'Internal Server Error',
            err:err.message
        })
    }
})

app.delete('/api/products/:id',async(req,res) =>{
    try{
        let id = req.params.id

        let product = await productModel.findByIdAndDelete(id)


        if(!product) {
            return res.status(404).json({
                message:'Product Not Found'
            })
        }


        res.status(200).json({
            message:`The Product with id ${id} is removed successfully`,
            product:product
        })
    }
    catch(err) {
        if(err.name ==='CastError') {
            return res.status(400).json({
                message:'Cast Error',
                err:err.message
            })
        }


        res.status(500).json({
            message:'Internal Server Error',
            err:err.message
        })
    }
})


