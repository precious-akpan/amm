import { STACKS_TESTNET } from "@stacks/network";
import {
    boolCV,
    bufferCV,
    Cl,
    cvToHex,
    fetchCallReadOnlyFn,
    hexToCV,
    PrincipalCV,
    uintCV,
    UIntCV,
} from "@stacks/transactions";

const AMM_CONTRACT_ADDRESS = "ST2J6C2H6K1D8F7Z5X5Y0Z5Y0Z5Y0Z5Y0Z5Y0Z5Y";
const AMM_CONTRACT_NAME = "amm";
const AMM_CONTRACT_PRINCIPAL = `${AMM_CONTRACT_ADDRESS}.${AMM_CONTRACT_NAME}`;