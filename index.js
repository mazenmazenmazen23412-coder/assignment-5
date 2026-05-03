import express from "express";
import fs from "fs/promises";

const port = 3000
const app = express()
app.use(express.json())
//!create
app.post("/user",async(req,res,next)=> {
    const { name, age, email } = req.body
    if (!name || !email ||!age) {
        return res.status(400).json({
            msg: "all fields are required",
            
        })
    }
    let data = await fs.readFile("./user.json", "utf-8")
    let users = JSON.parse(data)
    const isemailexist = users.find((user => user.email == email))
    if (isemailexist) {
        return res.status(409).json({
            msg:"email already exist"
        })
    }
    const newuser = {
        id: users.length ? users[users.length - 1].id + 1 : 1,
        name,
        email,
        age
    }
    users.push(newuser)
    await fs.writeFile("./user.json",JSON.stringify(users))
    return res.json({
            msg:"user add successfully"
        })
    })
    //! updata
app.patch("/user/:id",async (req,res,next) => {
    const userId = parseInt(req.params.id)
    const { name, age, email } = req.body
    let data = await fs.readFile("./user.json", "utf-8")
    let users = JSON.parse(data)
    const index = users.findIndex((user => user.id == userId))
    if (index == -1) {
        return res.json({
            msg:"user id not found"
        })
    }
    //check email
    if (email) {
        const exist = users.find((user => user.email == email && user.id != userId))
        if (exist) {
            return res.json({
                msg:"email already exist"
            })
        }
    }
    users[index].email =email||users[index].email
    users[index].name =name||users[index].name
    users[index].age =age||users[index].age

    await fs.writeFile("./user.json", JSON.stringify(users))
    res.json({
        msg:"user updata successfully"
    })
})

//!delete 
app.delete("/user/:id", async (req, res) => {
        const userId = parseInt(req.params.id);

        let data = await fs.readFile("./users.json", "utf-8");
        let users = JSON.parse(data);

        const index = users.findIndex(user => user.id == userId);

        
        if (index == -1) {
            return res.json({
                message: "User ID not found."
            });
        }

        users.splice(index, 1);

        await fs.writeFile("./users.json", JSON.stringify(users));

        return res.json({
            message: "User deleted successfully."
        });

    
    return res.json({
            msg:"user delete successfully"
        })
    }
);

//!userGETName


app.get("/user/getName",async (req, res) => {
    const { name } = req.query
    let data = await fs.readFile("./users.json", "utf-8");
    let users = JSON.parse(data);
    const users = users.find((user => user.name == name));
    if (users) {
        res.json(users)
    } else {
        res.json({
            msg:"user name not found"
        })
    }
    await fs.writeFile("./user.json", JSON.stringify(users))
    
})


//!GetAllUsers
app.get("/user", async (req, res) => {
    let data = await fs.readFile("./user.json", "utf-8");
    let users = JSON.stringify(data)
    res.json(users)
})



app.get('/user/filter', async (req, res) => {
    const { minAge } = req.query;

    const data = await fs.readFile('./users.json', 'utf-8');
    const users = JSON.parse(data);

    const filtered = users.filter(u => u.age >= minAge);

    if (filtered.length == 0) {
        res.json({ mes: "no user found" });
    } else {
        res.json(filtered);
    }
});

app.listen(port, () => {
    console.log("server is runninng ...");
    
})



