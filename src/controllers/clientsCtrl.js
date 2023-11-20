const clientsCtrl = {}

clientsCtrl.getClients = (req, res) => {
    res.json([{ "title": "clients" }]);
}

clientsCtrl.getClient = (req, res) => {
    const { id } = req.params
    res.json(
        [
            {
                "id": `${id}`,
                "name": "client",
                "lastname": "individual",
                "email": "client@test.com"
            }
        ]
    );

}

clientsCtrl.editClient = (req, res) => {
    const { id } = req.params
    const { name, lastname, email } = req.body
    res.json([req.body, { "status": "edited" }]);
}

clientsCtrl.deleteClient = (req, res) => {
    const { id } = req.params
    res.json({ "id": `${id}` }, { "status": "deleted" });
}

module.exports = clientsCtrl