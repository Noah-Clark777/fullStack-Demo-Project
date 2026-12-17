 const Tour = require('../models/tourModel')
//  const Review = require('../models/reviewModel')
//  const User = require('../models/userModel')
 const catchAsync = require('../utils/catchAsync')
 
 exports.getOverview= catchAsync(async(req,res)=>{
    // 1. get tour data from collection
    const tours = await Tour.find()
    // 2. build template
    //3. render that template using tour data from step 1
  res.status(200).render('overview',{
    title: 'All Tours',
    tours
  })
})

exports.getTour = catchAsync(async(req,res)=>{
  //1. get data from collection (including reviews and guides)
const tour = await Tour.findOne({slug: req.params.slug}).populate({
  path: 'reviews',
  select: 'review rating user'
})
  // build template 
  // render templae using the data 
  res.status(200).render('tour',{
    title: tour.name,
    tour
  })
})

  // const reviews = await Review.find()
  // const guides = await User.find('guides') 