module.exports.index =(req, res)=>
    res.render('index', { title: 'ACSC' });


module.exports.about =(req, res)=>
    res.render('about', { title: 'About' });


module.exports.contact =(req, res)=>
    res.render('contact', { title: 'Contact' });



