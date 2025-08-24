import Sequelize, { DataTypes, Model } from 'sequelize';
import { validaCPF } from '../utils/ValidaCPF.js';

export default class Agenda extends Model {//Aqui estamos a criar os nossos models
  static init(sequelize){
    super.init({
      nome: {
        type: Sequelize.STRING,
        defaultValue: '',
        validate: {
          len: {
            args: [3, 255],
            msg: 'O nome deve conter entre 3 a 255 caracteres'
          }
        }
      },
      sobrenome: {
        type: Sequelize.STRING,
        defaultValue: '',
        validate: {
          len: {
            args: [3, 255],
            msg: 'O nome deve conter entre 3 a 255 caracteres'
          }
        }
      },
      email: {
        type: Sequelize.STRING,
        defaultValue: '',
        validate: {
          isEmail: {
            msg: 'E-mail inválido'
          }
        }
      },
      telefone: {
        type: Sequelize.STRING,
        defaultValue: '',
        validate: {
          is:{
            args: [/^\(?\d{2}\)?[\s-]?[\s9]?\d{4}-?\d{4}$/],// Expressão regular para validar o telefone
            msg: 'Telefone inválido'
          }
        }
      },
      cpf: {
        type: Sequelize.STRING,
        defaultValue: '',
        validate: {
          isCpfValido(value) {
            // Chame a função 'validaCPF' diretamente. Não use 'this'.
            if (!validaCPF(value)) {
              throw new Error('O CPF fornecido não é válido!');
            }
          }
        }
      },
    }, {
      sequelize,
    });

    return this;
  }
}
