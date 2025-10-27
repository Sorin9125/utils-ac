/**
 * Functia primeste ca parametru baza de date si creaza tabelele si le goleste daca exista deja.
 * @param {object} database 
 * @return
 * Daca operatia a mers, functia va returna 'succes!'
 * Daca operatia esueaza, functia va intoarce 'eroare!'
 * @example
 * await resetDatabase(bazaDeDate)
 */

function resetDatabase(database: any) {
  return database
    .sync({ force: true })
    .then(() => {
      return "succes!";
    })
    .catch((err: any) => {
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
 * @example
 * await createElement(tableInCareVreiSaInserezi, elemntulPeCareVreiSa-lInserezi)
 */

function createElement(table: any, element: object) {
  return table
    .create(element)
    .then(() => {
      return "succes!";
    })
    .catch((err: any) => {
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
 * @example
 * await getElementById(tabelaInCareVretiSaCautati, idElementDorit)
 */

function getElementById(table: any, id: number) {
  return table
    .findByPk(id)
    .then((record: any) => {
      if (!record) {
        return `Elementul cu id-ul ${id} nu exista`;
      }
      return record.get(); // Sequelize instance → plain object
    })
    .catch((err: any) => {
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
 * @example
 * await getAllElements(tabelaDinCareVretiInformatii)
 */

function getAllElements(table: any) {
  return table
    .findAll()
    .then((elements: any) => {
      return elements.map((element: any) => element.get());
    })
    .catch((err: any) => {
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
 * @example
 * await updateElement(tabelaDinCareFaceParteObiectul, totObiectulCuProprietatileSchimbate, idElementCeVretiSa-lActualizati)
 */

function updateElement(table: any, element: object, id: number) {
  return table.findByPk(id)
    .then((existing: any) => {
      if (!existing) {
        return `Elementul cu id-ul ${id} nu exista`;
      }

      return table
        .update(element, { where: { id } })
        .then(() => {
          return "succes!";
        });
    })
    .catch((err: any) => {
      console.log(err);
      return "eroare!";
    });
}
/**
 * Functia primeste ca parametrii tabela din care face parte elementul si un id (numar intreg) si sterge elementul cu id-ul mentionat.
 * @return
 * Daca operatia a mers, functia va returna 'succes!'
 * Daca operatia esueaza, functia va intoarce 'eroare!'
 * @example 
 * await deleteElement(tabelaDinCareFaceElementul, idElementPeCareVretiSa-lStergeti)
 */

function deleteElement(table: any, id: number) {
  return table
    .findByPk(id)
    .then((existing: any) => {
      if (!existing) {
        return `Elementul cu id-ul ${id} nu exista`;
      }

      return table
        .destroy({ where: { id } })
        .then(() => {
          return "succes!";
        });
    })
    .catch((err: any) => {
      console.log(err);
      return "eroare!";
    });
}

export = {
  resetDatabase,
  createElement,
  getAllElements,
  getElementById,
  updateElement,
  deleteElement,
};
