# 🏥 M.O.P.S — Mobile OnChain Patient System

> A decentralised medical records platform built on the Ethereum blockchain, giving doctors unified, tamper-proof access to a patient's complete medical history at the point of care.

Built at **Syntax Error Hackathon** — Advanced to **Round 2**

---

## 🔍 Problem

Medical records today are fragmented across hospitals, clinics, and labs. When a patient visits a new doctor, critical history is often unavailable — leading to misdiagnosis, redundant tests, and preventable errors. Centralised databases are also vulnerable to breaches and manipulation.

---

## 💡 Solution

MOPS stores each patient's entire medical history as immutable records on the **Ethereum testnet** via Smart Contracts. No single entity owns the data — it lives on-chain, permanently and transparently, accessible to any authorised doctor with the patient's consent.

---

## ⚙️ How It Works

```
Patient registers → Medical data stored via Smart Contract on Ethereum Testnet
Doctor logs in → Fetches patient record via contract call → Views full history
```

1. **Patient onboarding** — patient registers and their records are written to the blockchain via a Solidity smart contract
2. **Authentication** — login system ensures only authorised users (patients/doctors) can access records
3. **Data retrieval** — doctors query the smart contract to fetch a patient's complete history instantly
4. **Immutability** — once written, records cannot be altered or deleted, ensuring integrity

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Smart Contracts | Solidity |
| Blockchain | Ethereum Testnet |
| Frontend | Vanilla HTML / CSS / JavaScript |
| Auth | Custom login system |


## 🔐 Key Features

- **Immutable records** — medical data written to blockchain cannot be tampered with
- **Decentralised storage** — no single point of failure or breach
- **Doctor authentication** — secure login before accessing any patient data
- **Unified history** — single source of truth for a patient's entire medical record
- **Transparent access** — all reads/writes are logged on-chain

---

## 👥 Team

Built at **Syntax Error Hackathon** 

---

