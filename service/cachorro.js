import RepositoryCachorro from '../repository/cachorro.js'
class ServiceCachorro {

Buscar() {
    return RepositoryCachorro
}

Detalhe(id) {
    if(!id) {
        throw new Error("Favor iformar todos o ID!")
    }
    
    const cachorro = RepositoryCachorro.find(it => it.id === id)

    if(!cachorro) {
        throw new Error("ID não encontrado!")
    }

    return cachorro
}

Criar(id, nome, dono, idade, qtdeBrinquedos) {
    if(!id || !nome || !dono || !idade || !qtdeBrinquedos) {
        throw new Error("Favor iformar todos os dados!")
    }
    RepositoryCachorro.push({ id, nome, dono, idade, qtdeBrinquedos })

    return { id, nome, dono, idade, qtdeBrinquedos }
}

Alterar(id) {
    if(!id) {
        throw new Error("Favor infotmar o ID")
    }
    const cachorro = RepositoryCachorro.find(it => it.id === id)

    if(!cachorro) {
        throw new Error("Cachorro não encontrado")
    }
    cachorro.nome = nome
    cachorro.dono = dono
    cachorro.idade = idade
    cachorro.qtdeBrinquedos = qtdeBrinquedos

    return cachorro
}

Deletar(id) {
    if(!id) {
        throw new Error("Favor informar o ID")
    }
    RepositoryCachorro.splice(it => it.id === id, 1)

    return id
}

}
export default new ServiceCachorro()