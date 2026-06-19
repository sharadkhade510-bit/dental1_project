var express=require('express');
var path=require('path');
var router=express.Router();
var query1=require('../db.js');
var fs=require('fs');


router.get('/',async(req,res)=>{
    // var sql='select* from login';
    // var data=await q(sql);
    // res.send(data);
    res.render('admin/login.ejs')
});
router.post('/login_check',async(req,res)=>{
    // res.send(req.body);
    var {username,password}=req.body;
    var sql='select * from login where username=? and password=?';
    var data=await query1(sql,[username,password]);
    if (data && data.length > 0){
        req.session.lid=data[0].lid;
        req.session.admin_name=data[0].admin_name;
        res.redirect('/admin/index');
    }else{
        res.redirect('/admin/');
    }
});

router.use((req,res,next)=>{
    res.locals.session=req.session;
        next();
    });

router.get('/logout',(req,res)=>{
    req.session.destroy();
    res.redirect('/admin/');
});

router.get('/index',(req,res)=>{
    var name=req.session.admin_name;
    res.render('admin/index.ejs',{aname:name});
});

router.get('/DentalSolutions',async(req,res)=>{
    var sql='select* from DentalSolutions';
    var data=await query1(sql);
    res.render('admin/DentalSolutions.ejs',{data:data})
});

router.post('/DentalSolutions_save',async(req,res)=>{
    var {title,description}=req.body;
    var sql='insert into DentalSolutions(title,description) values(?,?)';
    var data=await query1(sql,[title,description]);
    res.redirect('/admin/DentalSolutions');
})

router.get('/DentalSolutions_delete/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='delete from DentalSolutions where dsid=?';
    var data=await query1(sql,[id]);
    res.redirect('/admin/DentalSolutions');
});

router.get('/DentalSolutions_edit/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='select * from DentalSolutions where dsid=?';
    var data=await query1(sql,[id]);
    if(data && data.length > 0){
        res.render('admin/DentalSolutions_edit.ejs',{data:data[0]});
    }else{
        res.redirect('/admin/DentalSolutions');
    }
});

router.post('/DentalSolutions_edit_save/:id',async(req,res)=>{
    var id=req.params.id;
    var {title,description}=req.body;
    var sql='update DentalSolutions set title=?,description=? where dsid=?';
    var data=await query1(sql,[title,description,id]);
    res.redirect('/admin/DentalSolutions');
});

router.get('/our_services',async(req,res)=>{
    var sql='select* from ourservices';
    var data=await query1(sql);
    res.render('admin/our_services.ejs',{data:data})
});

router.post('/our_services_save',async(req,res)=>{
    var {title,description}=req.body;
    var sql='insert into ourservices(title,description) values(?,?)';
    var data=await query1(sql,[title,description]);
    res.redirect('/admin/our_services');
});

router.get('/our_services_delete/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='delete from ourservices where sid=?';
    var data=await query1(sql,[id]);
    res.redirect('/admin/our_services');
});

router.get('/our_services_edit/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='select * from ourservices where sid=?';
    var data=await query1(sql,[id]);
    if(data && data.length > 0){
        res.render('admin/our_services_edit.ejs',{data:data[0]});
    }else{
        res.redirect('/admin/our_services');
    }
});

router.post('/our_services_save/:id',async(req,res)=>{
    var id=req.params.id;
    var {title,description}=req.body;
    var sql='update ourservices set title=?,description=? where sid=?';
    var data=await query1(sql,[title,description,id]);
    res.redirect('/admin/our_services');
});

router.get('/ourteam',async(req,res)=>{
    var sql='select* from ourteam';
    var data=await query1(sql);
    res.render('admin/ourteam.ejs',{data:data});
});

router.post('/ourteam_save',async(req,res)=>{
    var {name,position}=req.body;
    var sql='insert into ourteam(name,position) values(?,?)';
    var data=await query1(sql,[name,position]);
    res.redirect('/admin/ourteam');
});
router.get('/ourteam_delete/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='delete from ourteam where tid=?';
    var data=await query1(sql,[id]);
    res.redirect('/admin/ourteam');
});

router.get('/ourteam_edit/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='select * from ourteam where tid=?';
    var data=await query1(sql,[id]);
    if(data && data.length > 0){
        res.render('admin/ourteam_edit.ejs',{data:data[0]});
    }else{
        res.redirect('/admin/ourteam');
    }
});
router.post('/ourteam_edit_save/:id',async(req,res)=>{
    var id=req.params.id;
    var {name,position}=req.body;
    var sql='update ourteam set name=?,position=? where tid=?';
    var data=await query1(sql,[name,position,id]);
    res.redirect('/admin/ourteam');
});
router.get('/faq',async(req,res)=>{
    var sql='select* from faq';
    var data=await query1(sql);
    res.render('admin/faq.ejs',{data:data});
});
router.post('/faq_save',async(req,res)=>{
    var {question,answer}=req.body;
    var sql='insert into faq(question,answer) values(?,?)';
    var data=await query1(sql,[question,answer]);
    res.redirect('/admin/faq');
});

router.get('/faq_delete/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='delete from faq where fid=?';
    var data=await query1(sql,[id]);
    res.redirect('/admin/faq');
});

router.get('/faq_edit/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='select * from faq where fid=?';
    var data=await query1(sql,[id]);
    if(data && data.length > 0){
        res.render('admin/faq_edit_save.ejs',{data:data[0]});
    }else{
        res.redirect('/admin/faq');
    }
});

router.post('/faq_edit_save/:id',async(req,res)=>{
    var id=req.params.id;
    var {question,answer}=req.body;
    var sql='update faq set question=?,answer=? where fid=?';
    var data=await query1(sql,[question,answer,id]);
    res.redirect('/admin/faq');
});

router.get('/pricing',async(req,res)=>{
    var sql='select* from pricing';
    var data=await query1(sql);
    res.render('admin/pricing.ejs',{data:data});
});

router.post('/pricing_save',async(req,res)=>{
    var {title,description,price,Procedures}=req.body;
    var sql='insert into pricing(title,description,price,Procedures) values(?,?,?,?)';
    var data=await query1(sql,[title,description,price,Procedures]);
    res.redirect('/admin/pricing');
});

router.get('/pricing_delete/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='delete from pricing where pid=?';
    var data=await query1(sql,[id]);
    res.redirect('/admin/pricing');
});

router.get('/pricing_edit/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='select * from pricing where pid=?';
    var data=await query1(sql,[id]);
    if(data && data.length > 0){
        res.render('admin/pricing_edit.ejs',{data:data[0]});
    }else{
        res.redirect('/admin/pricing');
    }
});
router.post('/pricing_edit_save/:id',async(req,res)=>{
    var id=req.params.id;
    var {title,description,price,Procedures}=req.body;
    var sql='update pricing set title=?,description=?,price=?,Procedures=? where pid=?';
    var sql=await query1(sql,[title,description,price,Procedures,id]);
    var sql_query='update pricing set title=?,description=?,price=?,Procedures=? where pid=?';
    await query1(sql_query,[title,description,price,Procedures,id]);
    res.redirect('/admin/pricing');
});

router.get('/blog',async(req,res)=>{
    var sql='select* from blog';
    var data=await query1(sql);
    res.render('admin/blog.ejs',{data:data});
});

router.post('/blog_save',async(req,res)=>{
    //  req.send(req.body);
    var {bdate,btitle,bdescription}=req.body;
    //  res.send(req.files);
     var fname=Date.now()+req.files.bphoto.name;
     const formattedDate = new Date(bdate).toISOString().split('T')[0];
     //  res.send(fname);
     var uploadpath=path.join(__dirname,'../','public/images/',fname);
     req.files.bphoto.mv(uploadpath);
     var sql='insert into blog(bdate,btitle,bdescription,bphoto) values(?,?,?,?)';
     var data=await query1(sql,[formattedDate,btitle,bdescription,fname]);
    //  res.send(data);
     res.redirect('/admin/blog');
});

router.get('/blog_delete/:id/:img',async(req,res)=>{
    var id=req.params.id;;
    var img=req.params.img;
    var imgpath=path.join(__dirname,'../','public/images/',img);
    fs.unlink(imgpath,(err)=>{});
    var sql='delete from blog where bid=?';
    var data=await query1(sql,[id]);
    res.redirect('/admin/blog');
})

router.get('/blog_edit/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='select * from blog where bid=?';
    var data=await query1(sql,[id]);
    res.render('admin/blog_edit.ejs',{data:data[0]});
});

router.post('/blog_edit_save/:id/:img',async(req,res)=>{
    var id=req.params.id;
    var img=req.params.img;
    var {bdate,btitle,bdescription}=req.body;
    const formattedDate = new Date(bdate).toISOString().split('T')[0];
    if(req.files){
        // res.send(req.files);
            var newimg=Date.now()+req.files.bphoto.name; 
            var uploadpath=path.join(__dirname,'../','public/images/',newimg);
            req.files.bphoto.mv(uploadpath);
            var imgpath=path.join(__dirname,'../','public/images/',img);
            fs.unlink(imgpath,(err)=>{});
         }else{
            var newimg=img;
        };
    var sql='update blog set bdate=?,btitle=?,bdescription=?,bphoto=? where bid=?';
    var data=await query1(sql,[formattedDate,btitle,bdescription,newimg,id]);
    res.redirect('/admin/blog');
});


router.get('/medicalteam',async(req,res)=>{
    var sql='select* from medicalteam';
    var data=await query1(sql);
    res.render('admin/medicalteam.ejs',{data:data});
});

router.post('/medicalteam_save',async(req,res)=>{
    // res.send(req.body);
    var {mname,mposition}=req.body;
    var fname=Date.now()+req.files.mphoto.name;
    var uploadpath=path.join(__dirname,'../','public/images/',fname);
    req.files.mphoto.mv(uploadpath);
    var sql='insert into medicalteam(mname,mposition,mphoto) values(?,?,?)';
    var data=await query1(sql,[mname,mposition,fname]);
    res.redirect('/admin/medicalteam');
});

router.get('/medicalteam_delete/:id/:img',async(req,res)=>{
    var id=req.params.id;;
    var img=req.params.img;
    var imgpath=path.join(__dirname,'../','public/images/',img);
    fs.unlink(imgpath,(err)=>{});
    var sql='delete from medicalteam where mid=?';
    var data=await query1(sql,[id]);
    res.redirect('/admin/medicalteam');
});

router.get('/medicalteam_edit/:id',async(req,res)=>{
    var id=req.params.id;
    var sql='select * from medicalteam where mid=?';
    var data=await query1(sql,[id]);
    res.render('admin/medicalteam_edit.ejs',{data:data[0]});
});

router.post('/medicalteam_edit_save/:id/:img',async(req,res)=>{
    var id=req.params.id;
    var img=req.params.img;
    var {mname,mposition}=req.body;
    if(req.files){
        // res.send(req.files);
            var newimg=Date.now()+req.files.mphoto.name; 
            var uploadpath=path.join(__dirname,'../','public/images/',newimg);
            req.files.mphoto.mv(uploadpath);
            var imgpath=path.join(__dirname,'../','public/images/',img);
            fs.unlink(imgpath,(err)=>{});
         }else{
            var newimg=img;
        };
        var sql='update medicalteam set mname=?,mposition=?,mphoto=? where mid=?';
        var data=await query1(sql,[mname,mposition,newimg,id]);
        res.redirect('/admin/medicalteam');
});

router.get('/appoinment_pending',async(req,res)=>{
    var sql='select* from appoinment_enquiry where status=?';
    var data=await query1(sql,['pending']);
    res.render('admin/appoinment_pending.ejs',{data:data});
});

router.get('/ap_conf/:id',async(req,res)=>{
    var id=req.params.id;
    // var {title,description}=req.body;
    var sql='update appoinment_enquiry set status=? where aid=?';
    var data=await query1(sql,['confirm',id]);
    res.redirect('/admin/appoinment_pending')
});
router.get('/ap_rej/:id',async(req,res)=>{
    var id=req.params.id;
    // var {title,description}=req.body;
    var sql='update appoinment_enquiry set status=? where aid=?';
    var data=await query1(sql,['reject',id]);
    res.redirect('/admin/appoinment_pending')
});

router.get('/appoinment_confirm',async(req,res)=>{
    var sql='select* from appoinment_enquiry LEFT JOIN service ON appoinment_enquiry.service_id=service.sid where appoinment_enquiry.status=?';
    // var sql='select* from appoinment_enquiry where status=?';
    var data=await query1(sql,['confirm']);
    res.render('admin/appoinment_confirm.ejs',{data:data});
});

router.get('/appoinment_reject',async(req,res)=>{
    var sql='select* from appoinment_enquiry where status=?';
    var data=await query1(sql,['reject']);
    res.render('admin/ ki',{data:data});
});

router.get('/appoinment_search',async(req,res)=>{
    // res.send(req.query);
    var from_date=req.query.from_date;
    var to_date=req.query.to_date;
    var status=req.query.status;
    var sql='select* from appoinment_enquiry where appoinment_date>=? and appoinment_date<=? and status=?';
    var data=await query1(sql,[from_date,to_date,status]);
    // res.send(data);
    res.render('admin/appoinment_pending.ejs',{data:data});
});









    



// router.get('/profile',(req,res)=>{
//     res.render('admin/profile.ejs')
// });

// router.get('/tables',(req,res)=>{
//     res.render('admin/tables.ejs')
// });

// router.get('/forms',(req,res)=>{
//     res.render('admin/forms.ejs')
// });

// router.get('/blank',(req,res)=>{
//     res.render('admin/blank.ejs')
// });

// router.get('/forgot',(req,res)=>{
//     res.render('admin/forgot.ejs')
// });

module.exports=router;
