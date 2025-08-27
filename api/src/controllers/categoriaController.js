import * as Categoria from '../models/CategoriaModel.js';

export const cadastrar = async (req, res) => {
    try {
        const categoria = req.body;

        // Verificar se o corpo da requisição contém os dados necessários
        if (!categoria || Object.keys(categoria).length === 0) {
            return res.status(400).json({
                success: false,
                status: 400,
                message: 'Dados do veículo não fornecidos'
            });
        }
        // Validar os dados do veículo
        if (!categoria.tipo || !categoria.icone || !categoria.data_cadastro || !categoria.data_alteracao) {
            return res.status(400).json({
                success: false,
                status: 400,
                message: 'Dados do cadastro incompletos ou inválidos'
            });
        }
        
        const novoCategoria = await Categoria.cadastrar(categoria);   
        res.status(201).json({
            success: true,
            status: 201,
            message: 'Categoria cadastrado com sucesso',
            categoriaId: novoCategoria
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            status: 500,
            message: 'Erro ao cadastrar veículo',
            error: error.message
        });
    }
};

export const consultar = async (req, res) => {
     res.status(200).json({
            success: true,
            status: 200,
            message: 'Em desenvolvimentosss'
        });
}

export const consultarTodos = async (req, res) => {
    const search = req.query.search || '';
    try {
    const categoria = await Categoria.consultarTodos(search);
        // Verificar se foram encontrados categoria
        if (categoria.length === 0) {
            return res.status(404).json({
                success: false,
                status: 404,
                message: 'Nenhuma categoria encontrada',
                data: []
            });
        }
        res.status(200).json({
            success: true,
            status: 200,
            message: 'Categoria consultados com sucesso',
            data: categoria
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            status: 500,
            message: 'Erro ao consultar categoria',
            error: error.message
        });
    }
};
