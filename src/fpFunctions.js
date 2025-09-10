const getChet = numbers => numbers.filter(n => n % 2 === 0); //четные значени€ из массива

const getKvad = numbers => numbers.map(n => n * n); //квадрат каждого значени€

const filterSvoistvo = (objects, property) => objects.filter(obj => obj.hasOwnProperty(property)); //объекты по свойству

const summaMas = numbers => numbers.reduce((accSum, item) => accSum + item, 0); //сумма элементов в массиве

const funcMas = (numbers, func) => numbers.map(func); //принимает функцию и массивб примен€€ ф. к каждому элементу массива (создает новый)

const sumKvadChet = numbers => summaMas(getKvad(getChet(numbers))); // сумма квадратов четных чисел

const srArifm = (objects, zadano, svoistvo) => {        //среднее арифметическое с условием дл€ заданного массива объектов
    if (!objects || objects.length === 0) return 0;

    const znach = objects
        .map(obj => obj[svoistvo])
        .filter(zn => typeof zn === 'number' && zn > zadano);

    if (znach.length === 0) return 0;
    return summaMas(znach) / znach.length;
};

module.exports = {
    getChet,
    getKvad,
    filterSvoistvo,
    summaMas,
    funcMas,
    sumKvadChet,
    srArifm
};