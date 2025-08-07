const db= require('../config/db');

exports.addque=(req,res)=>{
    let{ text,A,B,C,D,answer,category,difficulty}=req.body;
    let sql=`insert into question(\`text\`,A,B,C,D,answer,category,difficulty) values (?,?,?,?,?,?,?,?)`;
    db.query(sql,[text,A,B,C,D,answer,category,difficulty],(err,result)=>{
         if(err){
            console.log("data not inserted into database");
         }
         res.send({id:result.insertId,...req.body});
    });
};

exports.getque = (req, res) => {
    const search = req.query.q;
    let sql = "SELECT * FROM question";
    let params = [];

    if (search) {
        sql += " WHERE text LIKE ? OR A LIKE ? OR B LIKE ? OR C LIKE ? OR D LIKE ?";
        const likeSearch = `%${search}%`;
        params = [likeSearch, likeSearch, likeSearch, likeSearch, likeSearch];
    }

    db.query(sql, params, (err, result) => {
        if (err) {
            console.log("Error fetching questions", err);
            return res.status(500).send("Error");
        }
        res.send(result);
    });
};


exports.deleteque=(req,res)=>{
   db.query("delete from question where id=?",[req.params.id],(err,result)=>{
      if(err) return res.status(500).send(err);
    res.send({ message: "Deleted", id: req.params.id });
   });
};

exports.updateque=(req,res)=>{
     const { text, A, B, C, D, answer, category, difficulty } = req.body;
  const sql = `UPDATE question SET text=?, A=?, B=?, C=?, D=?, answer=?, category=?, difficulty=? WHERE id=?`;
  db.query(sql, [text, A, B, C, D, answer, category, difficulty, req.params.id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send({ message: "Updated", ...req.body });
  });
}