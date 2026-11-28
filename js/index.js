const ROSTER_DATA = {
  dates: [
    { "date": "2027-01-01", "day": 1, "month": 1, "year": 2027, "dow": "V" }, { "date": "2027-01-02", "day": 2, "month": 1, "year": 2027, "dow": "S" }, { "date": "2027-01-03", "day": 3, "month": 1, "year": 2027, "dow": "D" }, { "date": "2027-01-04", "day": 4, "month": 1, "year": 2027, "dow": "L" }, { "date": "2027-01-05", "day": 5, "month": 1, "year": 2027, "dow": "M" }, { "date": "2027-01-06", "day": 6, "month": 1, "year": 2027, "dow": "M" }, { "date": "2027-01-07", "day": 7, "month": 1, "year": 2027, "dow": "J" }, { "date": "2027-01-08", "day": 8, "month": 1, "year": 2027, "dow": "V" }, { "date": "2027-01-09", "day": 9, "month": 1, "year": 2027, "dow": "S" }, { "date": "2027-01-10", "day": 10, "month": 1, "year": 2027, "dow": "D" },
    { "date": "2027-01-11", "day": 11, "month": 1, "year": 2027, "dow": "L" }, { "date": "2027-01-12", "day": 12, "month": 1, "year": 2027, "dow": "M" }, { "date": "2027-01-13", "day": 13, "month": 1, "year": 2027, "dow": "M" }, { "date": "2027-01-14", "day": 14, "month": 1, "year": 2027, "dow": "J" }, { "date": "2027-01-15", "day": 15, "month": 1, "year": 2027, "dow": "V" }, { "date": "2027-01-16", "day": 16, "month": 1, "year": 2027, "dow": "S" }, { "date": "2027-01-17", "day": 17, "month": 1, "year": 2027, "dow": "D" }, { "date": "2027-01-18", "day": 18, "month": 1, "year": 2027, "dow": "L" }, { "date": "2027-01-19", "day": 19, "month": 1, "year": 2027, "dow": "M" }, { "date": "2027-01-20", "day": 20, "month": 1, "year": 2027, "dow": "M" },
    { "date": "2027-01-21", "day": 21, "month": 1, "year": 2027, "dow": "J" }, { "date": "2027-01-22", "day": 22, "month": 1, "year": 2027, "dow": "V" }, { "date": "2027-01-23", "day": 23, "month": 1, "year": 2027, "dow": "S" }, { "date": "2027-01-24", "day": 24, "month": 1, "year": 2027, "dow": "D" }, { "date": "2027-01-25", "day": 25, "month": 1, "year": 2027, "dow": "L" }, { "date": "2027-01-26", "day": 26, "month": 1, "year": 2027, "dow": "M" }, { "date": "2027-01-27", "day": 27, "month": 1, "year": 2027, "dow": "M" }, { "date": "2027-01-28", "day": 28, "month": 1, "year": 2027, "dow": "J" }, { "date": "2027-01-29", "day": 29, "month": 1, "year": 2027, "dow": "V" }, { "date": "2027-01-30", "day": 30, "month": 1, "year": 2027, "dow": "S" },
    { "date": "2027-01-31", "day": 31, "month": 1, "year": 2027, "dow": "D" }, { "date": "2027-02-01", "day": 1, "month": 2, "year": 2027, "dow": "L" }, { "date": "2027-02-02", "day": 2, "month": 2, "year": 2027, "dow": "M" }, { "date": "2027-02-03", "day": 3, "month": 2, "year": 2027, "dow": "M" }, { "date": "2027-02-04", "day": 4, "month": 2, "year": 2027, "dow": "J" }, { "date": "2027-02-05", "day": 5, "month": 2, "year": 2027, "dow": "V" }, { "date": "2027-02-06", "day": 6, "month": 2, "year": 2027, "dow": "S" }, { "date": "2027-02-07", "day": 7, "month": 2, "year": 2027, "dow": "D" }, { "date": "2027-02-08", "day": 8, "month": 2, "year": 2027, "dow": "L" }, { "date": "2027-02-09", "day": 9, "month": 2, "year": 2027, "dow": "M" },
    { "date": "2027-02-10", "day": 10, "month": 2, "year": 2027, "dow": "M" }, { "date": "2027-02-11", "day": 11, "month": 2, "year": 2027, "dow": "J" }, { "date": "2027-02-12", "day": 12, "month": 2, "year": 2027, "dow": "V" }, { "date": "2027-02-13", "day": 13, "month": 2, "year": 2027, "dow": "S" }, { "date": "2027-02-14", "day": 14, "month": 2, "year": 2027, "dow": "D" }, { "date": "2027-02-15", "day": 15, "month": 2, "year": 2027, "dow": "L" }, { "date": "2027-02-16", "day": 16, "month": 2, "year": 2027, "dow": "M" }, { "date": "2027-02-17", "day": 17, "month": 2, "year": 2027, "dow": "M" }, { "date": "2027-02-18", "day": 18, "month": 2, "year": 2027, "dow": "J" }, { "date": "2027-02-19", "day": 19, "month": 2, "year": 2027, "dow": "V" },
    { "date": "2027-02-20", "day": 20, "month": 2, "year": 2027, "dow": "S" }, { "date": "2027-02-21", "day": 21, "month": 2, "year": 2027, "dow": "D" }, { "date": "2027-02-22", "day": 22, "month": 2, "year": 2027, "dow": "L" }, { "date": "2027-02-23", "day": 23, "month": 2, "year": 2027, "dow": "M" }, { "date": "2027-02-24", "day": 24, "month": 2, "year": 2027, "dow": "M" }, { "date": "2027-02-25", "day": 25, "month": 2, "year": 2027, "dow": "J" }, { "date": "2027-02-26", "day": 26, "month": 2, "year": 2027, "dow": "V" }, { "date": "2027-02-27", "day": 27, "month": 2, "year": 2027, "dow": "S" }, { "date": "2027-02-28", "day": 28, "month": 2, "year": 2027, "dow": "D" }, { "date": "2027-03-01", "day": 1, "month": 3, "year": 2027, "dow": "L" },
    { "date": "2027-03-02", "day": 2, "month": 3, "year": 2027, "dow": "M" }, { "date": "2027-03-03", "day": 3, "month": 3, "year": 2027, "dow": "M" }, { "date": "2027-03-04", "day": 4, "month": 3, "year": 2027, "dow": "J" }, { "date": "2027-03-05", "day": 5, "month": 3, "year": 2027, "dow": "V" }, { "date": "2027-03-06", "day": 6, "month": 3, "year": 2027, "dow": "S" }, { "date": "2027-03-07", "day": 7, "month": 3, "year": 2027, "dow": "D" }, { "date": "2027-03-08", "day": 8, "month": 3, "year": 2027, "dow": "L" }, { "date": "2027-03-09", "day": 9, "month": 3, "year": 2027, "dow": "M" }, { "date": "2027-03-10", "day": 10, "month": 3, "year": 2027, "dow": "M" }, { "date": "2027-03-11", "day": 11, "month": 3, "year": 2027, "dow": "J" },
    { "date": "2027-03-12", "day": 12, "month": 3, "year": 2027, "dow": "V" }, { "date": "2027-03-13", "day": 13, "month": 3, "year": 2027, "dow": "S" }, { "date": "2027-03-14", "day": 14, "month": 3, "year": 2027, "dow": "D" }, { "date": "2027-03-15", "day": 15, "month": 3, "year": 2027, "dow": "L" }, { "date": "2027-03-16", "day": 16, "month": 3, "year": 2027, "dow": "M" }, { "date": "2027-03-17", "day": 17, "month": 3, "year": 2027, "dow": "M" }, { "date": "2027-03-18", "day": 18, "month": 3, "year": 2027, "dow": "J" }, { "date": "2027-03-19", "day": 19, "month": 3, "year": 2027, "dow": "V" }, { "date": "2027-03-20", "day": 20, "month": 3, "year": 2027, "dow": "S" }, { "date": "2027-03-21", "day": 21, "month": 3, "year": 2027, "dow": "D" },
    { "date": "2027-03-22", "day": 22, "month": 3, "year": 2027, "dow": "L" }, { "date": "2027-03-23", "day": 23, "month": 3, "year": 2027, "dow": "M" }, { "date": "2027-03-24", "day": 24, "month": 3, "year": 2027, "dow": "M" }, { "date": "2027-03-25", "day": 25, "month": 3, "year": 2027, "dow": "J" }, { "date": "2027-03-26", "day": 26, "month": 3, "year": 2027, "dow": "V" }, { "date": "2027-03-27", "day": 27, "month": 3, "year": 2027, "dow": "S" }, { "date": "2027-03-28", "day": 28, "month": 3, "year": 2027, "dow": "D" }, { "date": "2027-03-29", "day": 29, "month": 3, "year": 2027, "dow": "L" }, { "date": "2027-03-30", "day": 30, "month": 3, "year": 2027, "dow": "M" }, { "date": "2027-03-31", "day": 31, "month": 3, "year": 2027, "dow": "M" },
    { "date": "2027-04-01", "day": 1, "month": 4, "year": 2027, "dow": "J" }, { "date": "2027-04-02", "day": 2, "month": 4, "year": 2027, "dow": "V" }, { "date": "2027-04-03", "day": 3, "month": 4, "year": 2027, "dow": "S" }, { "date": "2027-04-04", "day": 4, "month": 4, "year": 2027, "dow": "D" }, { "date": "2027-04-05", "day": 5, "month": 4, "year": 2027, "dow": "L" }, { "date": "2027-04-06", "day": 6, "month": 4, "year": 2027, "dow": "M" }, { "date": "2027-04-07", "day": 7, "month": 4, "year": 2027, "dow": "M" }, { "date": "2027-04-08", "day": 8, "month": 4, "year": 2027, "dow": "J" }, { "date": "2027-04-09", "day": 9, "month": 4, "year": 2027, "dow": "V" }, { "date": "2027-04-10", "day": 10, "month": 4, "year": 2027, "dow": "S" }
  ],
  staff: [
    { "name": "ALARCON PEDRO", "region": "TUCUMAN", "days": [{ "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "1", "y": true }, { "v": "2", "y": true }, { "v": "3", "y": true }, { "v": "4", "y": true }, { "v": "5", "y": true }, { "v": "6", "y": true }, { "v": "7", "y": true }, { "v": "8", "y": true }, { "v": "9", "y": true }, { "v": "10", "y": true }, { "v": "11", "y": true }, { "v": "12", "y": true }, { "v": "13", "y": true }, { "v": "14", "y": true }, { "v": "15", "y": true }, { "v": "16", "y": true }, { "v": "17", "y": true }, { "v": "18", "y": true }, { "v": "19", "y": true }, { "v": "20", "y": true }, { "v": "21", "y": true }, { "v": "VT", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }]},
    { "name": "RODRIGUEZ EFRAIN", "region": "TUCUMAN", "days": [{ "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "-", "y": false }, { "v": "1", "y": true }, { "v": "2", "y": true }, { "v": "3", "y": true }, { "v": "4", "y": true }, { "v": "5", "y": true }, { "v": "6", "y": true }, { "v": "7", "y": true }, { "v": "8", "y": true }, { "v": "9", "y": true }, { "v": "10", "y": true }, { "v": "11", "y": true }, { "v": "12", "y": true }, { "v": "13", "y": true }, { "v": "14", "y": true }, { "v": "15", "y": true }, { "v": "VT", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }] },
    { "name": "PADUA WALTER", "region": "TUCUMAN", "days": [{ "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "1", "y": true }, { "v": "2", "y": true }, { "v": "3", "y": true }, { "v": "4", "y": true }, { "v": "5", "y": true }, { "v": "6", "y": true }, { "v": "7", "y": true }, { "v": "8", "y": true }, { "v": "9", "y": true }, { "v": "10", "y": true }, { "v": "11", "y": true }, { "v": "12", "y": true }, { "v": "13", "y": true }, { "v": "14", "y": true }, { "v": "15", "y": true }, { "v": "16", "y": true }, { "v": "17", "y": true }, { "v": "18", "y": true }, { "v": "19", "y": true }, { "v": "20", "y": true }, { "v": "21", "y": true }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "VT", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "ABRIL", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }] },
    { "name": "CISTERNA FERNANDO", "region": "TUCUMAN", "days": [{ "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "1", "y": true }, { "v": "2", "y": true }, { "v": "3", "y": true }, { "v": "4", "y": true }, { "v": "5", "y": true }, { "v": "6", "y": true }, { "v": "7", "y": true }, { "v": "8", "y": true }, { "v": "9", "y": true }, { "v": "10", "y": true }, { "v": "11", "y": true }, { "v": "12", "y": true }, { "v": "13", "y": true }, { "v": "14", "y": true }, { "v": "VT", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }] },
    { "name": "LUNA GONZALO", "region": "TUCUMAN", "days": [{ "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "1", "y": true }, { "v": "2", "y": true }, { "v": "3", "y": true }, { "v": "4", "y": true }, { "v": "5", "y": true }, { "v": "6", "y": true }, { "v": "7", "y": true }, { "v": "8", "y": true }, { "v": "9", "y": true }, { "v": "10", "y": true }, { "v": "11", "y": true }, { "v": "12", "y": true }, { "v": "13", "y": true }, { "v": "14", "y": true }, { "v": "VT", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }] },
    { "name": "MIRANDA JOSE LUIS", "region": "SALTA | JUJUY", "days": [{ "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "1", "y": true }, { "v": "2", "y": true }, { "v": "3", "y": true }, { "v": "4", "y": true }, { "v": "5", "y": true }, { "v": "6", "y": true }, { "v": "7", "y": true }, { "v": "8", "y": true }, { "v": "9", "y": true }, { "v": "10", "y": true }, { "v": "11", "y": true }, { "v": "12", "y": true }, { "v": "13", "y": true }, { "v": "14", "y": true }, { "v": "VT", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "ABRIL", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }] },
    { "name": "FERRARI IGNACIO", "region": "SALTA | JUJUY", "days": [{ "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "1", "y": true }, { "v": "2", "y": true }, { "v": "3", "y": true }, { "v": "4", "y": true }, { "v": "5", "y": true }, { "v": "6", "y": true }, { "v": "7", "y": true }, { "v": "8", "y": true }, { "v": "9", "y": true }, { "v": "10", "y": true }, { "v": "11", "y": true }, { "v": "12", "y": true }, { "v": "13", "y": true }, { "v": "14", "y": true }, { "v": "15", "y": true }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "VT", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "ABRIL", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }] },
    { "name": "FRIAS SEBASTIAN", "region": "SALTA | JUJUY", "days": [{ "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "1", "y": true }, { "v": "2", "y": true }, { "v": "3", "y": true }, { "v": "4", "y": true }, { "v": "5", "y": true }, { "v": "6", "y": true }, { "v": "7", "y": true }, { "v": "8", "y": true }, { "v": "9", "y": true }, { "v": "10", "y": true }, { "v": "11", "y": true }, { "v": "12", "y": true }, { "v": "13", "y": true }, { "v": "14", "y": true }, { "v": "15", "y": true }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "VT", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }] },
    { "name": "FARFAN VICTOR", "region": "SALTA | JUJUY", "days": [{ "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "1", "y": true }, { "v": "2", "y": true }, { "v": "3", "y": true }, { "v": "4", "y": true }, { "v": "5", "y": true }, { "v": "6", "y": true }, { "v": "7", "y": true }, { "v": "8", "y": true }, { "v": "9", "y": true }, { "v": "10", "y": true }, { "v": "11", "y": true }, { "v": "12", "y": true }, { "v": "13", "y": true }, { "v": "14", "y": true }, { "v": "15", "y": true }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "VT", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "X", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }, { "v": "", "y": false }] }
  ]
};

// Recorta los últimos 10 días (abril 2027) tanto de dates como de cada persona
const APRIL_COUNT = ROSTER_DATA.dates.filter(d => d.month === 4).length;

if (APRIL_COUNT > 0) {
  ROSTER_DATA.dates = ROSTER_DATA.dates.slice(0, ROSTER_DATA.dates.length - APRIL_COUNT);
  ROSTER_DATA.staff.forEach(person => {
    person.days = person.days.slice(0, person.days.length - APRIL_COUNT);
  });
}

const MONTH_NAMES = {
  1: "ENERO 2027",
  2: "FEBRERO 2027",
  3: "MARZO 2027",
}

const filterRegion = document.getElementById("filterRegion");
const filterMonth = document.getElementById("filterMonth");
const searchName = document.getElementById("searchName");
const toggleWorkX = document.getElementById("toggleWorkX");
const btnToggleView = document.getElementById("btnToggleView");
const btnToggleText = document.getElementById("btnToggleText");
const gridView = document.getElementById("gridView");
const summaryView = document.getElementById("summaryView");

const PENDING_STORAGE_KEY = "rosterPendingVacDays";

// --- Días pendientes por defecto (opcional: cargá acá si querés valores fijos iniciales) ---
const DEFAULT_PENDING_DAYS = {
  "ALARCON PEDRO": 0,
  "RODRIGUEZ EFRAIN": 6,
  "PADUA WALTER": 0,
  "CISTERNA FERNANDO": 7,
  "LUNA GONZALO": 0,
  "MIRANDA JOSE LUIS": 0,
  "FERRARI IGNACIO": 6,
  "FRIAS SEBASTIAN": 6,
  "FARFAN VICTOR": 6,
};

let isSummary = false;

function formatDateAR(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

function getSavedPendingDays() {
  try {
    const raw = localStorage.getItem(PENDING_STORAGE_KEY);
    return raw ? JSON.parse(raw) : { ...DEFAULT_PENDING_DAYS };
  } catch (e) {
    return { ...DEFAULT_PENDING_DAYS };
  }
}

function savePendingDay(personName, value) {
  const saved = getSavedPendingDays();
  if (value === "" || value === null || value === undefined) {
    delete saved[personName];
  } else {
    saved[personName] = Number(value);
  }
  localStorage.setItem(PENDING_STORAGE_KEY, JSON.stringify(saved));
}

function renderGrid() {
  const selectedRegion = filterRegion.value;
  const selectedMonth = filterMonth.value;
  const query = searchName.value.trim().toLowerCase();
  const showX = toggleWorkX.checked;

  const dateIndices = [];
  ROSTER_DATA.dates.forEach((d, idx) => {
    if (selectedMonth === "ALL" || String(d.month) === selectedMonth) {
      dateIndices.push(idx);
    }
  });

  const monthGroups = [];
  dateIndices.forEach(idx => {
    const m = ROSTER_DATA.dates[idx].month;
    if (!monthGroups.length || monthGroups[monthGroups.length - 1].month !== m) {
      monthGroups.push({ month: m, count: 1 });
    } else {
      monthGroups[monthGroups.length - 1].count++;
    }
  });

  let headHtml = `
    <tr>
      <th rowspan="2" class="sticky-col text-start ps-3">PERSONAL / ZONA</th>
      ${monthGroups.map(g => `<th colspan="${g.count}" class="month-header">${MONTH_NAMES[g.month]}</th>`).join("")}
    </tr>
    <tr>
  `;

  dateIndices.forEach(idx => {
    const d = ROSTER_DATA.dates[idx];
    const isWeekend = d.dow === "S" || d.dow === "D";
    headHtml += `
      <th class="day-header ${isWeekend ? "weekend-col" : ""}" title="${formatDateAR(d.date)}">
        <div>${d.dow}</div>
        <div>${String(d.day).padStart(2, "0")}</div>
      </th>
    `;
  });
  headHtml += `</tr>`;
  document.getElementById("rosterHead").innerHTML = headHtml;

  const filteredStaff = ROSTER_DATA.staff.filter(p => {
    const matchRegion = selectedRegion === "ALL" || p.region === selectedRegion;
    const matchName = !query || p.name.toLowerCase().includes(query);
    return matchRegion && matchName;
  });

  const regions = ["TUCUMAN", "SALTA | JUJUY"];
  let bodyHtml = "";

  regions.forEach(reg => {
    const group = filteredStaff.filter(p => p.region === reg);
    if (!group.length) return;

    const zonaClass = reg === "TUCUMAN" ? "zona-tucuman" : "zona-noa";

    bodyHtml += `
      <tr class="region-row ${zonaClass}">
        <td class="sticky-col ps-3">${reg} (${group.length})</td>
        <td colspan="${dateIndices.length}"></td>
      </tr>
    `;

    group.forEach(person => {
      bodyHtml += `<tr><td class="sticky-col ps-3">${person.name}</td>`;
      dateIndices.forEach(idx => {
        const cell = person.days[idx];
        const d = ROSTER_DATA.dates[idx];
        const isWeekend = d.dow === "S" || d.dow === "D";
        let cls = isWeekend ? "weekend-col " : "";
        let text = cell.v;

        if (cell.y) {
          cls += "cell-vac";
        } else if (cell.v === "VT") {
          cls += "cell-vt";
        } else if (cell.v === "X") {
          cls += "cell-work";
          if (!showX) text = "";
        } else if (cell.v === "-") {
          cls += "cell-dash";
        }

        bodyHtml += `<td class="${cls}" title="${person.name} · ${formatDateAR(d.date)}: ${cell.v || 'Franco'}">${text}</td>`;
      });
      bodyHtml += `</tr>`;
    });
  });

  if (!bodyHtml) {
    bodyHtml = `<tr><td colspan="${dateIndices.length + 1}" class="text-center py-4 text-muted">No se encontraron resultados para los filtros seleccionados.</td></tr>`;
  }

  document.getElementById("rosterBody").innerHTML = bodyHtml;
}

function renderSummary() {
  const selectedRegion = filterRegion.value;
  const query = searchName.value.trim().toLowerCase();
  const savedPending = getSavedPendingDays();

  const filteredStaff = ROSTER_DATA.staff.filter(p => {
    const matchRegion = selectedRegion === "ALL" || p.region === selectedRegion;
    const matchName = !query || p.name.toLowerCase().includes(query);
    return matchRegion && matchName;
  });

  let html = "";
  filteredStaff.forEach(person => {
    let vacDates = [];
    let vtDate = "-";

    person.days.forEach((cell, idx) => {
      const dateObj = ROSTER_DATA.dates[idx];
      if (!dateObj) return;
      const dIso = dateObj.date;
      if (cell.y) vacDates.push(dIso);
      if (cell.v === "VT") vtDate = formatDateAR(dIso);
    });

    const startVac = vacDates.length ? formatDateAR(vacDates[0]) : "-";
    const endVac = vacDates.length ? formatDateAR(vacDates[vacDates.length - 1]) : "-";
    const badgeRegion = person.region === "TUCUMAN"
      ? `<span class="badge bg-primary-subtle text-primary border border-primary-subtle">TUCUMAN</span>`
      : `<span class="badge bg-info-subtle text-info-emphasis border border-info-subtle">SALTA | JUJUY</span>`;

    const pendingVal = savedPending[person.name] ?? "";

    html += `
      <tr>
        <td>${badgeRegion}</td>
        <td class="fw-bold">${person.name}</td>
        <td class="text-center"><span class="badge bg-warning text-dark fs-6">${vacDates.length} días</span></td>
        <td>${startVac}</td>
        <td>${endVac}</td>
        <td><span class="badge bg-success">${vtDate}</span></td>
        <td class="text-center">
          <input
            type="number"
            min="0"
            max="99"
            class="form-control form-control-sm text-center mx-auto pending-input"
            placeholder="0"
            value="${pendingVal}"
            data-person="${person.name}"
          >
        </td>
      </tr>
    `;
  });

  const summaryBody = document.getElementById("summaryBody");
  summaryBody.innerHTML = html;

  summaryBody.querySelectorAll(".pending-input").forEach(input => {
    input.addEventListener("input", (e) => {
      savePendingDay(e.target.dataset.person, e.target.value);
    });
  });
}

function updateAll() {
  renderGrid();
  renderSummary();
}

filterRegion.addEventListener("change", updateAll);
filterMonth.addEventListener("change", updateAll);
searchName.addEventListener("input", updateAll);
toggleWorkX.addEventListener("change", renderGrid);

btnToggleView.addEventListener("click", () => {
  isSummary = !isSummary;
  gridView.classList.toggle("d-none", isSummary);
  summaryView.classList.toggle("d-none", !isSummary);
  btnToggleText.textContent = isSummary ? "Volver a Grilla" : "Resumen por Persona";
});

updateAll();

// --- Modo Oscuro ---
const btnDarkMode = document.getElementById("btnDarkMode");
const darkModeIcon = document.getElementById("darkModeIcon");
const darkModeText = document.getElementById("darkModeText");

function applyTheme(theme) {
  document.documentElement.setAttribute("data-bs-theme", theme);
  const isDark = theme === "dark";
  darkModeIcon.className = isDark ? "bi bi-sun-fill text-warning" : "bi bi-moon-stars-fill";
  darkModeText.textContent = isDark ? "Modo Claro" : "Modo Oscuro";
  localStorage.setItem("rosterTheme", theme);
}

const savedTheme = localStorage.getItem("rosterTheme") || "light";
applyTheme(savedTheme);

btnDarkMode.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-bs-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});