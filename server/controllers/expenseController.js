const { validationResult } = require("express-validator");

const expenseService =
require("../services/expenseService");

const createExpense = async (req,res)=>{

    const errors = validationResult(req);

    if(!errors.isEmpty()){

        return res.status(400).json({
            success:false,
            errors:errors.array()
        });

    }

    try{

        const result =
        await expenseService.createExpense(
            req.body,
            req.user
        );

        res.status(201).json(result);

    }
    catch(err){
         console.error(err);
        res.status(500).json({
            success:false,
            message:err.message
        });

    }

};

const deleteExpense = async(req,res)=>{

    try{

        const result =
        await expenseService.deleteExpense(

            req.params.expenseId,

            req.user.id

        );

        res.json(result);

    }

    catch(err){

        res.status(400).json({

            success:false,

            message:err.message

        });

    }

};

const getGroupExpenses = async (req, res) => {

    try {

        console.log("Controller Hit");
        console.log(req.params);
        console.log(req.user);

        const result =
            await expenseService.getGroupExpenses(
                req.params.groupId,
                req.user.id
            );

        res.status(200).json(result);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

module.exports={
    createExpense, getGroupExpenses, deleteExpense
    
};