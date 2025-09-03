"use strict";
/**
 * Functia primeste ca parametru baza de date si creaza tabelele si le goleste daca exista deja.
 * @param {object} database
 * @return
 * Daca operatia a mers, functia va returna 'succes!'
 * Daca operatia esueaza, functia va intoarce 'eroare!'
 */
function resetDatabase(database) {
    return database
        .sync({ force: true })
        .then(() => {
        return "succes!";
    })
        .catch((err) => {
        console.log(err);
        return "eroare!!";
    });
}
/**
 * Functia primeste ca parametrii o tabela si un element pe care il insereaza in tabela transmisa
 * @param {object} table
 * @param {object} element
 * @return
 * Daca operatia a mers, functia va returna 'succes!'
 * Daca operatia esueaza, functia va intoarce 'eroare!'
 */
function createElement(table, element) {
    return table
        .create(element)
        .then(() => {
        return "succes";
    })
        .catch((err) => {
        console.log(err);
        return "eroare!";
    });
}
/**
 * Functia primeste ca parametru o tabela si un id (numar intreg) si intoarce elementul cu id-ul mentionat
 * @param {object} table
 * @param {number} id
 * @return
 * Daca operatia a mers, functia va return elementul cu id-ul mentionat
 * Daca operatia esueaza, funcia va intoarce 'eroare!'
 */
function getElementById(table, id) {
    return table
        .findByPk(id)
        .then((game) => {
        return game.get();
    })
        .catch((err) => {
        console.log(err);
        return "eroare!";
    });
}
/**
 * Functia primeste ca parametru o tabela si intoarce toate elementele din ea
 * @param {object} table
 * @return
 * Daca operatia a mers, functia va returna un vector cu toate elementele din tabela
 * Daca operatia esueaza, functia va intoarce 'eroare!'
 */
function getAllElements(table) {
    return table
        .findAll()
        .then((elements) => {
        return elements.map((element) => element.get());
    })
        .catch((err) => {
        console.log(err);
        return "eroare!";
    });
}
/**
 * Functia primeste ca parametrii tabela din care face parte elementul ce doreste sa fie actualizat,
 * noul element si un id (numar intreg) pentru a putea actualiza elementul cu id-ul transmis.
 * @param {object} table
 * @param {object} element
 * @param {number} id
 * @return
 * Daca operatia a mers, functia va intoarce 'succes!'
 * Daca operatia esuaza, functia va intoarce 'eroare!'
 */
function updateElement(table, element, id) {
    return table
        .update(element, { where: {
            id: id,
        },
    })
        .then(() => {
        return "succes";
    })
        .catch((err) => {
        console.log(err);
        return "eroare";
    });
}
/**
 * Functia primeste ca parametrii tabela din care face parte elementul si un id (numar intreg) si sterge elementul cu id-ul mentionat.
 * @return
 * Daca operatia a mers, functia va returna 'succes!'
 * Daca operatia esueaza, functia va intoarce 'eroare!'
 */
function deleteElement(table, id) {
    return table
        .destroy({
        where: {
            id: id,
        },
    })
        .then(() => {
        return "succes!";
    })
        .catch((err) => {
        console.log(err);
        return "eroare!";
    });
}
module.exports = {
    resetDatabase,
    createElement,
    getAllElements,
    getElementById,
    updateElement,
    deleteElement,
};
//# sourceMappingURL=utils.js.map