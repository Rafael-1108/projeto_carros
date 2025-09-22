import dados from "../models/dados.js";

const { carros } = dados;
let resultado = carros;

const getAllCarros = (req, res) => {
    res.status(200).json({
    total: resultado.length,
    carros: resultado
    });
}

const getCarroById = (req, res) => {
    const id = parseInt(req.params.id);

    const carro = carros.find(c => c.id === parseInt (id));

    if(!carro){
        return res.status(404).json({
            success: false,
            message: `Carro com id: ${id} não existe`
        })
    }

    res.status(200).json({
    total: 1,
    carro: carro
    })
}

const createCarro = (req, res) => {
    const { nome, modelo, ano, cor, qtdeVitorias, velocidadeMaxima } = req.body;
    const classeLista = [ "Hatch", "Sedan", "SUV / Crossover", "Picape", "Caminhão / Van utilitária", "Esportivo" ]

    if(!nome || !modelo || !ano || !cor ){
        return res.status(400).json({
            success: false,
            message: "Nome, modelo, ano e cor são obrigatórios para um carro"
        });
    }

    if (!classe || !classeLista.includes(classe.toLowerCase())) {
        return res.status(400).json({
            success: false,
            message: `O campo 'classe' é obrigatório e deve ser uma das opções: ${classeLista.join(", ")}!`
        });
    }

    const novoCarro = {
        id: carros.length + 1,
        nome: nome,
        ano: parseInt (ano),
        cor: cor,
        qtdeVitorias: qtdeVitorias,
        velocidadeMaxima: velocidadeMaxima,
        classe,
    }

    carros.push(novoCarro);

    res.status(201).json({
    success: true,
    message: "Novo carro criado com sucesso",
    carro: novoCarro
    })
}

const deleteCarro = (req,res) => {
    const id = parseInt(req.params.id);

    if(isNaN(id)){
        return res.status(400).json({
            success: false,
            message: "O id deve ser válido"
        })
    }

    const carroRemover = carros.find(c => c.id === id);

    if(!carroRemover) {
        return res.status(404).json({
            sucess: false,
            message: `Carro com o id ${id} não existe`
        })
    }

    const carrosFiltrados = carros.filter(carro => carro.id !== id);

    carros.splice(0, carros.length, ...carrosFiltrados);

    res.status(200).json({
        success: true,
        message: `O carro com id: ${id} foi removido com sucesso`
    })

}

const updateCarro = (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, modelo, ano, cor, qtdeVitorias, velocidadeMaxima, classe } = req.body;
    const idParaEditar = id;
    const classeLista = [ "Hatch", "Sedan", "SUV / Crossover", "Picape", "Caminhão / Van utilitária", "Esportivo" ]

    if (isNaN(idParaEditar)) {
        return res.status(400).json({
            success: false,
            messag: "O id deve ser um número válido"
        }) 
    }

    const carroExiste = carros.find(carros => carros.id === idParaEditar);

    if (!carroExiste) {
        return res.status(404).json({
            success: false,
            message: `O carro com o id: ${id} não foi encontrado`
        })
    }

    if(classe) {
        if (!classeLista.includes(classe.toLowerCase())) {
            return res.status(400).json({
                success: false,
                message: `O campo 'classe' deve ser uma das opções: ${classeLista.join(", ")}!`
            });
        } 
    }

    const carrosAtualizados = carros.map(carro => carro.id === idParaEditar ? {
        ...carro,
        ...(nome && {nome}),
        ...(ano && {ano} ),
        ...(cor && {cor}),
        ...(qtdeVitorias && {qtdeVitorias}),
        ...(modelo && {modelo}), 
        ...(velocidadeMaxima && {velocidadeMaxima: parseInt(velocidadeMaxima)}),
        ...(classe && {classe})
    }
        : carro
    );

    carros.splice(0, carros.length, ...carrosAtualizados);

    const carroEditado = carros.find(carro => carro.id === idParaEditar);
    res.status(200).json({
        success: true, 
        message: "Dados atializados com sucesso",
        carro: carroEditado
    }) 
}

const getCarroPorCor = (req, res) => {
    let cor = req.params.cor;
    
    const corEscolhida = carros.filter(c => c.cor.toLowerCase() === cor.toLowerCase());

    if (!corEscolhida) {
        return res.status(400).json({
            succes: false,
            message: `O carro com a cor ${cor} não existe`
        })
    }

    res.status(200).json ({
        success: true,
        message: corEscolhida
    })
}

const getCarrosComFotos = (req, res) => {
    const { tamanho } = req.params; // ex: "32x32" ou "64x64"

    // filtra apenas os carros que tenham foto nesse tamanho
    const carrosComFotos = carros.filter(carro => carro.foto && carro.foto[tamanho]);

    if (carrosComFotos.length === 0) {
        return res.status(404).json({
            success: false,
            message: `Nenhum carro possui fotos na proporção ${tamanho}`
        });
    }

    res.status(200).json({
        success: true,
        total: carrosComFotos.length,
        carros: carrosComFotos
    });
};

export { getAllCarros, getCarroById, createCarro, deleteCarro, updateCarro, getCarroPorCor, getCarrosComFotos };