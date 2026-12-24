const mysql=require('mysql2/promise')
const dotenv=require('dotenv')
dotenv.config()

const db =mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    connectionLimit: 10,
    waitForConnections: true

})

async function getAllUsers(){
    try{
        const[rows]= await db.execute("SELECT * FROM users")
        return rows
    }
    catch(err){
        console.log("ERROR",err)
    }
}
async function getUserById(user_id) {
    try {
        const sql="SELECT * FROM users where user_id=?"
        const[rows]= await db.execute(sql,[user_id])
        return rows[0] || null
    } catch (err) {
        console.log("ERROR :",err)
    }
}
async function getUserByEmail(email) {
    try{
        const sql="SELECT * FROM users WHERE email=?"
        const[rows]=await db.execute(sql,[email])
        return rows[0] || null
    }
    catch(err){
        console.log("ERROR:",err)
    }
}
async function CreateUser(name,email,password,phone,designation,role) {
    try {
        const sql="INSERT INTO USERS(name, email, password, phone, designation, role) VALUES(?,?,?,?,?,?)"
        const[rows]=await db.execute(sql,[name,email,password,phone,designation,role])
        return rows.insertId 
    } catch (err) {
        console.log("ERROR:",err)
    }
}
async function UpdateUser(name,phone,designation,user_id) {
    try {
        const sql="UPDATE users SET name=?,phone=?,designation=? WHERE user_id=?"
        const[rows]=await db.execute(sql,[name,phone,designation,user_id])
        return rows || null
    } catch (err) {
        console.log("ERROR:",err)
    }
    
}
async function UpdateStatus(status,user_id) {
    try {
        const sql="UPDATE users SET status=? WHERE user_id=?"
        const[rows]=await db.execute(sql,[status,user_id])
        return rows || null
    } catch (err) {
        console.log("ERROR:",err)
    }
}

async function deleteUser(user_id) {
    try {
        const sql="DELETE FROM USERS WHERE user_id=?"
        const[rows]= await db.execute(sql,[user_id])
        return rows.affectedRows
    } catch (err) {
        console.log("ERROR:",err)
    }
}
//console.log("------------------------------------END USER FUNCTIONS-------------------")
async function getAllCourses() {
    try {
        const sql="SELECT * FROM courses"
    const[rows]=await db.execute(sql)
    return rows

    } catch (err) {
        console.log("ERROR",err)
    }
}

async function getCourseById(course_id) {
    try {
        const sql="SELECT * FROM courses WHERE course_id=?"
        const[rows]=await db.execute(sql,[course_id])
        return rows[0] || null
    } catch (err) {
        console.log("ERROR",err)
    }
}

async function CreateCourse(course_name,description,start_date,end_date,total_planned_hours) {
    try {
        const sql="INSERT INTO COURSES(course_name,description,start_date,end_date,total_planned_hours) VALUES(?,?,?,?,?)"
        const[rows]=await db.execute(sql,[course_name,description,start_date,end_date,total_planned_hours])
        return rows.insertId 
    } catch (err) {
        console.log("ERROR:",err)
    }
}

async function UpdateCourse(course_name,description,start_date,end_date,total_planned_hours,course_id) {
    try {
        const sql="UPDATE courses SET course_name=?,description=?,start_date=?,end_date=?,total_planned_hours=? WHERE course_id=?"
        const[rows]=await db.execute(sql,[course_name,description,start_date,end_date,total_planned_hours,course_id])
        return rows || null
    } catch (err) {
        console.log("ERROR:",err)
    }
    
}

async function UpdateCourseStatus(status,course_id) {
    try {
        const sql="UPDATE courses SET status=? WHERE course_id=?"
        const[rows]=await db.execute(sql,[status,course_id])
        return rows || null
    } catch (err) {
        console.log("ERROR:",err)
    }
}

async function deleteCourse(course_id) {
    try {
        const sql="DELETE FROM courses WHERE course_id=?"
        const[rows]= await db.execute(sql,[course_id])
        return rows.affectedRows
    } catch (err) {
        console.log("ERROR:",err)
    }
}
async function getCourseByStatus(status) {
    try {
        const sql="SELECT * FROM courses WHERE status=?"
        const[rows]=await db.execute(sql,[status])
        return rows
    } catch (err) {
        console.log("ERROR",err)
    }
}
//console.log("------------------------------------END COURSE FUNCTIONS-------------------")

async function getAllModules() {
    try {
        const sql="SELECT * FROM modules"
    const[rows]=await db.execute(sql)
    return rows

    } catch (err) {
        console.log("ERROR",err)
    }
}
async function getModuleById(module_id) {
    try {
        const sql="SELECT * FROM modules WHERE module_id=?"
        const[rows]=await db.execute(sql,[module_id])
        return rows[0] || null
    } catch (err) {
        console.log("ERROR",err)
    }
}

async function getModuleByCourse(course_id) {
    try {
        const sql="SELECT * FROM modules WHERE course_id=?"
        const[rows]=await db.execute(sql,[course_id])
        return rows[0] || null
    } catch (err) {
        console.log("ERROR",err)
    }
}

async function CreateModule(course_id,module_name,description,planned_hours) {
    try {
        const sql="INSERT INTO modules(course_id,module_name,description,planned_hours) VALUES(?,?,?,?)"
        const[rows]=await db.execute(sql,[course_id,module_name,description,planned_hours])
        return rows.insertId 
    } catch (err) {
        console.log("ERROR:",err)
    }
}

async function UpdateModule(module_name,description,planned_hours,module_id) {
    try {
        const sql="UPDATE modules SET module_name=?,description=?,planned_hours=? WHERE module_id=?"
        const[rows]=await db.execute(sql,[module_name,description,planned_hours,module_id])
        return rows || null
    } catch (err) {
        console.log("ERROR:",err)
    }
    
}

async function UpdateModuleStatus(status,module_id) {
    try {
        const sql="UPDATE modules SET status=? WHERE module_id=?"
        const[rows]=await db.execute(sql,[status,module_id])
        return rows || null
    } catch (err) {
        console.log("ERROR:",err)
    }
}

async function deleteModule(module_id) {
    try {
        const sql="DELETE FROM modules WHERE module_id=?"
        const[rows]= await db.execute(sql,[module_id])
        return rows.affectedRows
    } catch (err) {
        console.log("ERROR:",err)
    }
}
async function mainUser() {
    try {
        console.log("----------------------1 GET ALL USER-----------------------------")
        const user = await getAllUsers()
        console.log(user)

        console.log("----------------------2 GET USER BY ID-------------------------- ")
        const user_id = 2
        const userbyId = await getUserById(user_id)
        console.log(userbyId)

        console.log("----------------------3 GET USER BY EMAIL-------------------------")
        const email="sneha@gmail.com"
        const userbyemail = await getUserByEmail(email)
        console.log(userbyemail)

        console.log("----------------------4 CREATE USER -------------------------")
        const createUser= await CreateUser("Disha","disha@123","12344","1234567890","HR","Admin")
        console.log("Inserted User ID:",createUser)
        
        console.log("----------------------5 UPDATE USER BY ID-------------------------")
        const update = await UpdateUser("Divya","9373393866","HR",3)
        console.log("UPDATE :",update)
        console.log("Affected Rows:", update.affectedRows)

        console.log("----------------------6.UPDATE STATUS BY ID-------------------------")
        const updateStatus=await UpdateStatus("Inactive",6)
        console.log("Status update",updateStatus)
        console.log("Affected Rows:",updateStatus.affectedRows)

        console.log("----------------------7.DELETE USER--------------------------------")
        const deleteuser = await deleteUser(5)
        console.log("Delete user",deleteUser)
        console.log("Affected Rows:", deleteUser.affectedRows)


        
    } catch (err) {
        console.log("ERRROR:",err)
    }
    finally{
        await db.end()
    }
}
//mainUser()
async function mainCourses() {
    try {
        console.log("-------------------------1.ALL COURSE-------------------------------")
        const getcourse=await getAllCourses()
        console.log("All Course :",getcourse)

        console.log("-------------------------2.GET COURSE BY ID-------------------------------")
        const courseById=await getCourseById(2)
        console.log(courseById)

        console.log("-------------------------3.CREATE NEW COURSE-------------------------------")
        const createcourse=await CreateCourse('Machine Learning', 'Machine learning algorithms and practical implementation', '2026-05-01', '2026-07-31', 90.00, 'Inactive')

        console.log("Inserted course id",createcourse)
        console.log("-------------------------4.UPDATE COURSE-------------------------------")
        const updateCourse=await UpdateCourse('Data Science', 'Data analysis, statistics, Python and data visualization', '2026-06-01', '2026-08-31', 100.00,6)
        console.log(updateCourse)
        console.log("Affected Rows",updateCourse.affectedRows)

        console.log("-------------------------5.UPDATE COURSE STATUS-------------------------")
        const status=await UpdateCourseStatus("Inactive",6)
        console.log(status)
        console.log("Affected Rows:",status.affectedRows)
        console.log("-------------------------6.DELETE COURSE-------------------------------")
        const delCourse= await deleteCourse(16)
        console.log(delCourse)
        console.log("Affected Rows:",delCourse.affectedRows)

        console.log("-------------------------7.GET COURSE BY STATUS-------------------------------")
        const courseStatus=await getCourseByStatus("Active")
        console.log(courseStatus)
    } catch (error) {
        console.log("ERRROR:",err)
    }
    finally{
        await db.end()
    }
}
//mainCourses()

async function mainModules(){
    try {
        console.log("-------------------------1.ALL MODULES-------------------------------")
        const getModules=await getAllModules()
        console.log("All modules:",getModules)

        console.log("-------------------------2.GET MODULE BY ID-------------------------------")
        const moduleById=await getModuleById(3)
        console.log("Get by module Id",moduleById)

        console.log("-------------------------3.GET MODULE BY COURSE-------------------------------")
        const moduleByCourse=await getModuleByCourse(1)
        console.log("Module by course id",moduleByCourse)

        console.log("-------------------------4.CREATE NEW MODULES---------------------------------")
        const createModule=await CreateModule(5, 'Machine Learning Algorithms', 'Introduction to supervised and unsupervised learning algorithms', 25.00,)
        console.log("Module Id:",createModule)

        console.log("-------------------------5.UPDATE MODULE-------------------------------")
        const updatemod=await UpdateModule('Natural Language Processing', 'Text processing, tokenization, sentiment analysis and NLP techniques', 20.00,5)
        console.log(updatemod)
        console.log("Affected Rows",updatemod.affectedRows)

        console.log("-------------------------6.UPDATE MODULE STATUS-------------------------")
        const status=await UpdateModuleStatus("Inactive",6)
        console.log(status)
        console.log("Affected Rows:",status.affectedRows)
        console.log("-------------------------7.DELETE MODULE-------------------------------")
        const delModule= await deleteModule(14)
        console.log("Affected Row",delModule)
    } catch (err) {
        console.log("ERROR:",err)
    }
    finally{
        await db.end()
    }
}
mainModules()