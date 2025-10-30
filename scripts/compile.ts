import * as fs from "fs";
import process from "process";
import { Cell, Address } from "@ton/core";
import { compileFunc } from "@ton-community/func-js";


console.log(
    "================================================================="
);
console.log(
    "Compile script is running, let's find some FunC code to compile..."
);

async function compileScript() {
    const compileResult = await compileFunc({
        targets: ["./contracts/main.fc"],
        sources: (x) => fs.readFileSync(x).toString("utf8")
    });

    if (compileResult.status === "error") {
        console.log(" - OH NO! Compilation Errors! The compiler output was:");
        console.log(`\n${compileResult.message}`);
        process.exit(1);
    }

    console.log(" - Compilation successful!");

    const hexArtifact = 'build/main.compiled.json';

    fs.writeFileSync(
        hexArtifact, 
        JSON.stringify({
            hex: Cell.fromBoc(Buffer.from(compileResult.codeBoc, "base64"))[0]
                .toBoc()
                .toString("hex")
        })
    );

    console.log(" - Compiled code saved to " + hexArtifact);
}

// Шестнадцатеричный хэш адреса
const rawAddress = 'a3935861f79daf59a13d6d182e1640210c02f98e3df18fda74b8f5ab141abf18';
const workchain = 0; // Рабочая сеть

// Создаем объект Address
const address = new Address(workchain, Buffer.from(rawAddress, 'hex'));

// Преобразуем в удобный для пользователя формат
const userFriendlyAddress = address.toString({
    testOnly: false, // Указываем, что это не тестовая сеть
    bounceable: true, // Защита от отправки на несуществующий адрес
});

console.log(userFriendlyAddress);

compileScript();
