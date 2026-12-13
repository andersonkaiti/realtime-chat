# WebSocket Course

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![AWS Lambda](https://img.shields.io/badge/AWS-Lambda-FF9900?logo=awslambda&logoColor=white)
![DynamoDB](https://img.shields.io/badge/DynamoDB-4053D6?logo=amazondynamodb&logoColor=white)
![Serverless](https://img.shields.io/badge/Serverless-Framework-FD5750?logo=serverless&logoColor=white)

Chat em tempo real com **WebSocket**: frontend em React e backend serverless na AWS (API Gateway, Lambda e DynamoDB).

## Como funciona

```mermaid
flowchart LR
    Client([Cliente]) <-->|WebSocket| APIGW[API Gateway<br/>WebSocket API]

    APIGW -->|$connect| L1[wsConnect]
    APIGW -->|sendMessage| L2[wsSendMessage]
    APIGW -->|$disconnect| L3[wsDisconnect]
    Schedule([EventBridge<br/>uma vez por dia]) --> L4[wsGarbageCollector]

    L1 & L2 & L3 & L4 --> DDB[(DynamoDB<br/>connections_table)]
```

## Como rodar

Requisitos: Node.js 24+, pnpm 11.5+ e credenciais AWS configuradas.

```bash
pnpm install

# backend
cd ws-api
pnpm dlx serverless deploy
```

Crie `frontend/.env` com a URL `wss://` exibida no deploy:

```env
VITE_WEBSOCKET_URL=wss://<api-id>.execute-api.sa-east-1.amazonaws.com/dev
```

```bash
# frontend
cd ../frontend
pnpm dev
```

---

Projeto desenvolvido como parte do curso do JStack.
