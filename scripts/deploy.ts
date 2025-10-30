import { address, toNano } from "@ton/core";
import { MainContract } from "../wrappers/MainContract";
import { compile, NetworkProvider } from "@ton/blueprint";

export async function run(provider: NetworkProvider) {
  const codeCell = await compile("MainContract");

  const myContract = MainContract.createFromConfig(
    {
      number: 0, // initial value of the counter
      address: address("0QBZmiqKK2yHTUXKA_lyT0csKncP7YNnC0YurR2ujHszNDzJ"),
      owner_address: address(
        "0QBZmiqKK2yHTUXKA_lyT0csKncP7YNnC0YurR2ujHszNDzJ"
      ),
    },
    codeCell
  );

  const openedContract = provider.open(myContract);

  openedContract.sendDeploy(provider.sender(), toNano("0.05"));

  await provider.waitForDeploy(myContract.address);
}
