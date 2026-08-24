import ServiceCachorro from '../service/cachorro.js'

class ControllerCachorro {

    Buscar(_, res) {
        try {
            const cachorros = ServiceCachorro.Buscar()
            res.send({ message: cachorros })
        } catch (error) {
            res.status(500).send({
                message: error.message
            })
        }
    }

    Detalhe(req, res) {
        try {
            const id = req.params.id

            const cachorro = ServiceCachorro.Detalhe(id)

            res.send({ message: cachorro })
        } catch (error) {
            res.status(500).send({
                message: error.message
            })
        }
    }

    Criar(req, res) {
        try {
            const { id, nome, dono, idade, qtdeBrinquedos } = req.body

            ServiceCachorro.Criar(id, nome, dono, idade, qtdeBrinquedos)

            res.send({ message: "Cadastrado com sucesso" })
        } catch (error) {
            res.status(500).send({
                message: error.message
            })
        }
    }

    Alterar(req, res) {
        try {
            const id = req.params.id
            const { nome, dono, idade, qtdeBrinquedos } = req.query

            ServiceCachorro.Alterar(nome, dono, idade, qtdeBrinquedos)

            res.send({ message: "Alterado com sucesso" })
        } catch (error) {
            res.status(500).send({
                message: error.message
            })
        }
    }

    Deletar(req, res) {
        try {
            const id = req.params.id

            ServiceCachorro.Deletar(id)

            res.send({ message: "Deletado" })
        } catch (error) {
            res.status(500).send({
                message: error.message
            })
        }
    }

}
export default new ControllerCachorro()