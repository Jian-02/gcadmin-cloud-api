# Genesys Cloud Admin Page – Backend API (Spring Boot)

## Description
**Genesys Cloud Admin 페이지용 Backend API 서버**입니다.  
본 서버는 관리자(Admin) 페이지에서 필요한 핵심 비즈니스 로직을 처리하며, **Genesys Cloud 플랫폼과의 API 연동을 담당하는 중간 계층(Backend Gateway)** 역할을 수행합니다.

주요 목적은 **Frontend Admin 페이지에서 필요한 데이터를 안전하게 제공하고, Genesys Cloud 사용자 및 인증 정보를 조회 및 검증하는 것**입니다.

### 주요 특징
- Frontend Admin 페이지 전용 **RESTful API 서버**
- **Genesys Cloud 계정 기반 인증 처리**
- **Genesys Cloud Java SDK 기반 사용자 조회**
- **토큰 기반 세션 유지 및 만료 관리**
- 향후 **Genesys Cloud Permission 기반 권한 관리 확장 예정**

### 현재 구현 상태
- Genesys Cloud Java SDK 연동 완료
- 이메일 기반 사용자 조회 기능 구현
- 기본 인증 및 세션 유지 로직 구현

---

# Scope (현재 범위)

## 1. Admin 페이지 Backend API
관리자 페이지에서 사용하는 **RESTful API 엔드포인트 제공**

주요 기능
- 관리자 로그인 처리
- 사용자 정보 조회
- 인증 및 세션 관리

---

## 2. Genesys Cloud 사용자 연동
Frontend에서 전달된 이메일 정보를 기반으로 **Genesys Cloud 내부 사용자 조회 및 검증**

동작 방식
1. 로그인 요청 시 이메일 정보 수신
2. Genesys Cloud API를 통해 사용자 검색
3. 실제 Genesys Cloud 사용자 여부 확인
4. 사용자 정보 반환

사용 API
- `UsersApi`

---

## 3. 세션 관리
Backend에서 인증 후 **토큰 기반 세션 유지 로직 제공**

구성
- Backend: 인증 결과 및 토큰 만료 시간 반환
- Frontend: Local Storage 기반 세션 관리
- 토큰 만료 시 자동 로그아웃 처리

---

## 4. 권한(Role) 관리 (향후 계획)
현재는 기본 인증만 수행하며, 향후 다음 기능을 추가 예정

- Genesys Cloud **Permissions 연동**
- 관리자 역할(Role) 기반 접근 제어
- Admin 기능별 권한 분리

---

# Project Setup

프로젝트 빌드 및 실행을 위해 다음 환경이 필요합니다.

### Requirements
- Java 17 이상
- Gradle 또는 Maven
- Spring Boot 3.x

### Build & Run

```bash
# 프로젝트 빌드 (Gradle 기준)
./gradlew build

# 애플리케이션 실행
./gradlew bootRun

