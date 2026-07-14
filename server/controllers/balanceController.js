const balanceService =
require("../services/balanceService");

const getBalances = async (req, res) => {

    try {

        const result =
        await balanceService.getBalances(
            req.params.groupId,
            req.user.id
        );

        res.json(result);

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success:false,
            message:err.message
        });

    }

};

module.exports = {
    getBalances
};