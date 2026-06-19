var express=require('express');
var router=express.Router();
var query1=require('../db.js');

router.get('/', async (req, res) => {
    var sql = 'select* from faq';
    var data = await query1(sql);
    var sql1 = 'select* from blog';
    var data1 = await query1(sql1);
    var ser_sql = 'select* from service';
    var ser_data = await query1(ser_sql);
    //
    res.render('web/index.ejs', { data: data, data1: data1, service:ser_data }); // ✅ बरोबर
});

router.post('/book_appoiment',async(req,res)=>{
    // res.send(req.body);
    var {name,email,service_id,appoinment_date}=req.body;
    var sql='insert into appoinment_enquiry(name,email,service_id,appoinment_date,status) values(?,?,?,?,?)';
    var data=await query1(sql,[name,email,service_id,appoinment_date,'pending']);
    res.redirect('/');
});
router.get('/Whyus',(req,res)=>{
    res.render('web/Whyus.ejs')
});

router.get('/service',async(req,res)=>{
    var sql='select* from ourservices';
    var data=await query1(sql);
    res.render('web/service.ejs',{data:data})
});


router.get('/team',async(req,res)=>{
    var sql='select* from ourteam';
    var data=await query1(sql);
    var sql1='select* from medicalteam';
    var data1=await query1(sql1);
    res.render('web/team.ejs',{data:data, data1:data1})
});

router.get('/Pricing',async(req,res)=>{
    var sql='select* from pricing';
    var data=await query1(sql);
    res.render('web/Pricing.ejs',{data:data});
});

router.get('/DentalSolutions',async(req,res)=>{
    var sql='select* from DentalSolutions';
    var data=await query1(sql);
    res.render('web/DentalSolutions.ejs',{data:data});
});
module.exports=router;