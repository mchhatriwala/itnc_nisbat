CREATE DATABASE if not exists ajdb
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE ajdb;
DROP TABLE IF EXISTS mumin, candidate, member, matchmaking, followup, _jamaat;

CREATE TABLE mumin (
  date_created     DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ITS              INT UNSIGNED,
  name_en          VARCHAR(50),
  name_ar          VARCHAR(50),
  age              SMALLINT UNSIGNED,
  gender           BIT,
  height           SMALLINT UNSIGNED,
  marital_status   VARCHAR(20),
  jamaat_id        SMALLINT UNSIGNED,
  address          VARCHAR(500),
  watan            VARCHAR(50),
  phone            VARCHAR(20),
  email            VARCHAR(50),
  whatsapp         VARCHAR(20),
  last_synced_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (jamaat_id)        REFERENCES _jamaat(jamaat_id),
  PRIMARY KEY (date_created, its),
  UNIQUE KEY (ITS)
);

CREATE TABLE candidate (
  date_created        DATETIME(6)        NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  ITS                 INT UNSIGNED       NOT NULL,
  member_its          INT UNSIGNED,
  branch              VARCHAR(20),
  darajah             SMALLINT UNSIGNED,
  mother_name         VARCHAR(50),
  qualification       TEXT,
  about_yourself      TEXT,
  hobbies             TEXT,
  spouse_preferences  TEXT,
  parents_view        TEXT,
  member_remarks      TEXT,
  PRIMARY KEY (date_created, its),
  UNIQUE KEY (ITS),
  FOREIGN KEY (ITS)        REFERENCES mumin(ITS),
  FOREIGN KEY (member_its) REFERENCES member(ITS)
);

CREATE TABLE member (
  date_created    DATETIME(6)        NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  ITS             INT UNSIGNED       PRIMARY KEY,
  role            VARCHAR(30)        NOT NULL,
  is_active       BIT(1),
  candidate_count INT                UNSIGNED DEFAULT 0,
  password_hash   VARCHAR(20)        NOT NULL,
  UNIQUE(ITS),
  FOREIGN KEY (its) REFERENCES mumin(its)
);

CREATE TABLE matchmaking (
  matchmaking_id     INT             UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  from_candidate_its INT             UNSIGNED NOT NULL,
  from_member_its    INT             UNSIGNED,
  to_candidate_its   INT             UNSIGNED NOT NULL,
  to_member_its      INT             UNSIGNED,
  matchmaking_status VARCHAR(20)     NOT NULL,
  date_created       DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (from_candidate_its) REFERENCES candidate(its),
  FOREIGN KEY (from_member_its)    REFERENCES member(its),
  FOREIGN KEY (to_candidate_its)   REFERENCES candidate(its),
  FOREIGN KEY (to_member_its)      REFERENCES member(its),
  CHECK (from_candidate_its <> to_candidate_its),
  PRIMARY KEY (date_created, from_candidate_its, to_candidate_its)
);

CREATE TABLE profile_update(
       date_created        DATETIME(6)     NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
	   candidate_its       INT             UNSIGNED NOT NULL,
       member_its          INT             UNSIGNED,
       
       FOREIGN KEY (candidate_its)        REFERENCES mumin(ITS),
       FOREIGN KEY (member_its)           REFERENCES mumin(ITS),
       FOREIGN KEY (candidate_its)        REFERENCES candidate(ITS),       
       FOREIGN KEY (member_its)           REFERENCES member(ITS)
       );

CREATE TABLE _jamaat (
  jamaat_id        SMALLINT UNSIGNED,
  jamaat           VARCHAR(50),
  jamiaat          VARCHAR(50),
  
  FOREIGN KEY (jamaat_id)   REFERENCES mumin(jamaat_id));