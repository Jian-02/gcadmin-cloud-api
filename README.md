<p align="center">
  <a href="http://nestjs.com/" target="blank">
    <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
  </a>
</p>

<p align="center">
  <b>Genesys Cloud Admin Page – Backend API</b>
</p>

---

## Description

사내 기본 **Skeleton 프로젝트를 기반**으로 한
**Genesys Cloud Admin 페이지용 Backend API**입니다.

* Frontend Admin 페이지를 위한 API 서버
* 인증은 **Genesys Cloud 계정 기반 로그인(SSO 연계)**을 목표로 함
* 현재는 Genesys Cloud 로그인 연동을 위한 기본 구조만 구성

---

## Scope (현재 범위)

* Admin 페이지 Backend API
* Genesys Cloud 사용자 계정으로 로그인 시도
* 관리 기능 구현 이전 단계

> 권한(Role), 세부 보안 정책은 로그인 연동 이후 단계에서 정의 예정

---

## Project setup

```bash
npm install
```

## Compile and run the project

```bash
# development
npm run start

# watch mode
npm run start:dev

# production mode
npm run start:prod
```

---

## Project Structure

```
.
├─ src/
│  ├─ auth/                # 인증 (Genesys Cloud OAuth)
│  ├─ common/              # 공통 코드 (types, utils, guards 등)
│  ├─ app.module.ts
│  └─ main.ts
│
├─ package.json
├─ tsconfig.json
├─ nest-cli.json
└─ README.md
```

---

## Authentication

* 목표: **Genesys Cloud 계정으로 로그인 (SSO)**
* 방식: Genesys Cloud OAuth / OIDC 연계 예정
* 현재 상태: 구조만 준비, 실제 연동은 진행 중

---

## Notes

* 본 프로젝트는 NestJS 공식 Starter를 기반으로 구성됨
* 불필요한 정책/설계 설명은 최소화함

---

## License

MIT License
