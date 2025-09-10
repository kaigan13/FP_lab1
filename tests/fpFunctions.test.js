const {
    getChet,
    getKvad,
    filterSvoistvo,
    summaMas,
    funcMas,
    sumKvadChet,
    srArifm
} = require('../src/fpFunctions.js');

describe('ФП функции', () => {
    // Тест для getChet
    describe("фильтрация четных чисел", () => {
        test("возвращает четные числа из смешанного массива", () => {
            expect(getChet([1, 2, 3, 4, 5, 6])).toEqual([2, 4, 6]);
        });

        test("возвращает пустой массив при отсутствии четных чисел", () => {
            expect(getChet([1, 3, 5])).toEqual([]);
        });

        test("обрабатывает пустой массив", () => {
            expect(getChet([])).toEqual([]);
        });

        test("обрабатывает отрицательные числа", () => {
            expect(getChet([-3, -2, -1, 0, 1, 2])).toEqual([-2, 0, 2]);
        });

        test("обрабатывает массив только с четными числами", () => {
            expect(getChet([2, 4, 6, 8])).toEqual([2, 4, 6, 8]);
        });
    });

    // Тест для getKvad
    describe("вычисление квадратов чисел", () => {
        test("возвращает квадраты положительных чисел", () => {
            expect(getKvad([1, 2, 3])).toEqual([1, 4, 9]);
        });

        test("возвращает квадраты отрицательных чисел", () => {
            expect(getKvad([-2, -3])).toEqual([4, 9]);
        });

        test("обрабатывает ноль", () => {
            expect(getKvad([0])).toEqual([0]);
        });

        test("обрабатывает пустой массив", () => {
            expect(getKvad([])).toEqual([]);
        });

        test("обрабатывает десятичные числа", () => {
            expect(getKvad([0.5, 1.5])).toEqual([0.25, 2.25]);
        });
    });

    // Тест для filterSvoistvo
    describe("фильтрация объектов по свойству", () => {
        const testData = [
            { id: 1, name: "Ksenia" },
            { name: "Lisa" },
            { id: 2, title: "Test" },
            { id: 0, value: null }
        ];

        test("фильтрует объекты по существующему свойству", () => {
            expect(filterSvoistvo(testData, 'id')).toEqual([
                { id: 1, name: "Ksenia" },
                { id: 2, title: 'Test' },
                { id: 0, value: null }
            ]);
        });

        test('возвращает пустой массив при отсутствии свойства', () => {
            expect(filterSvoistvo(testData, "nonexistent")).toEqual([]);
        });

        test("обрабатывает пустой массив объектов", () => {
            expect(filterSvoistvo([], "id")).toEqual([]);
        });

        test("фильтрует по свойству со значением null/undefined", () => {
            expect(filterSvoistvo(testData, "value")).toEqual([
                { id: 0, value: null }
            ]);
        });
    });

    // Тест для summaMas
    describe("суммирование элементов массива", () => {
        test("суммирует положительные числа", () => {
            expect(summaMas([1, 2, 3])).toBe(6);
        });

        test("суммирует отрицательные числа", () => {
            expect(summaMas([-1, -2, -3])).toBe(-6);
        });

        test("суммирует смешанные числа", () => {
            expect(summaMas([-1, 2, -3, 4])).toBe(2);
        });

        test("обрабатывает пустой массив", () => {
            expect(summaMas([])).toBe(0);
        });

        test("обрабатывает массив с одним элементом", () => {
            expect(summaMas([5])).toBe(5);
        });

        test("обрабатывает нулевые значения", () => {
            expect(summaMas([0, 0, 0])).toBe(0);
        });
    });

    // Тест для funcMas
    describe("применение функции к элементам массива", () => {
        test("применяет функцию удвоения", () => {
            const double = x => x * 2;
            expect(funcMas([1, 2, 3], double)).toEqual([2, 4, 6]);
        });

        test("применяет функцию преобразования в строку", () => {
            const toString = x => x.toString();
            expect(funcMas([1, 2, 3], toString)).toEqual(['1', '2', '3']);
        });

        test("обрабатывает пустой массив", () => {
            const double = x => x * 2;
            expect(funcMas([], double)).toEqual([]);
        });

        test("применяет функцию к объектам", () => {
            const getName = obj => obj.name;
            const data = [{ name: 'Alice' }, { name: 'Bob' }];
            expect(funcMas(data, getName)).toEqual(['Alice', 'Bob']);
        });
    });

    // Тест для sumKvadChet
    describe("сумма квадратов четных чисел", () => {
        test("вычисляет сумму квадратов четных чисел", () => {
            expect(sumKvadChet([1, 2, 3, 4, 5, 6])).toBe(56); // 4 + 16 + 36
        });

        test("возвращает 0 при отсутствии четных чисел", () => {
            expect(sumKvadChet([1, 3, 5])).toBe(0);
        });

        test("обрабатывает пустой массив", () => {
            expect(sumKvadChet([])).toBe(0);
        });

        test("обрабатывает отрицательные четные числа", () => {
            expect(sumKvadChet([-2, -4, 1, 3])).toBe(20); // 4 + 16
        });

        test("обрабатывает нулевые значения", () => {
            expect(sumKvadChet([0, 1, 2, 3])).toBe(4); // 0 + 4
        });
    });

    // Тест для srArifm
    describe("среднее арифметическое с условием", () => {
        const testData = [
            { value: 10 },
            { value: 20 },
            { value: 30 },
            { value: 5 },
            { value: null },
            { value: 'not a number' },
            { noValue: 15 }
        ];

        test("вычисляет среднее арифметическое для значений выше порога", () => {
            expect(srArifm(testData, 15, 'value')).toBe(25); // (20 + 30) / 2
        });

        test("возвращает 0 при отсутствии подходящих значений", () => {
            expect(srArifm(testData, 100, "value")).toBe(0);
        });

        test("обрабатывает пустой массив", () => {
            expect(srArifm([], 10, "value")).toBe(0);
        });

        test("игнорирует нечисловые значения", () => {
            const data = [{ value: 10 }, { value: 'text' }, { value: 20 }];
            expect(srArifm(data, 5, "value")).toBe(15); // (10 + 20) / 2
        });

        test("обрабатывает массив с одним подходящим элементом", () => {
            const data = [{ value: 10 }, { value: 5 }];
            expect(srArifm(data, 8, "value")).toBe(10);
        });

        test("обрабатывает отсутствие свойства у некоторых объектов", () => {
            const data = [{ value: 10 }, { other: 20 }, { value: 30 }];
            expect(srArifm(data, 5, "value")).toBe(20); // (10 + 30) / 2
        });
    });
});