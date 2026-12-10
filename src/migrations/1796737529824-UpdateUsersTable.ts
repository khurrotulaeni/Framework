import { MigrationInterface, QueryRunner } from "typeorm";

export class UpdateUsersTable1796737529824 implements MigrationInterface {
    name = 'UpdateUsersTable1796737529824'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "refresh_tokens" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "user_id" uuid NOT NULL, "token_hash" character varying(255) NOT NULL, "expires_at" TIMESTAMP NOT NULL, "revoked_at" TIMESTAMP, "created_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_7d8bee0204106019488c4c50ffa" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "publishedYear"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "isAvailable"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "price"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "stock"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "author"`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "UQ_ff66b2a0db2923231a209815e40"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "isbn"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "title"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "nama" character varying(65) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" ADD "email" character varying(65) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email")`);
        await queryRunner.query(`ALTER TABLE "users" ADD "password" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" ADD "phone" character varying(65) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" ADD "alamat" character varying NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" ADD "foto" character varying(65)`);
        await queryRunner.query(`ALTER TABLE "users" ADD "isActive" boolean NOT NULL DEFAULT true`);
        await queryRunner.query(`ALTER TABLE "refresh_tokens" ADD CONSTRAINT "FK_3ddc983c5f7bcf132fd8732c3f4" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "refresh_tokens" DROP CONSTRAINT "FK_3ddc983c5f7bcf132fd8732c3f4"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "isActive"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "foto"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "alamat"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "phone"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "password"`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "email"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "nama"`);
        await queryRunner.query(`ALTER TABLE "users" ADD "title" character varying(30) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" ADD "isbn" character varying(45) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "UQ_ff66b2a0db2923231a209815e40" UNIQUE ("isbn")`);
        await queryRunner.query(`ALTER TABLE "users" ADD "author" character varying(25) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "users" ADD "stock" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "users" ADD "price" numeric(12,2) NOT NULL DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "users" ADD "isAvailable" boolean NOT NULL DEFAULT true`);
        await queryRunner.query(`ALTER TABLE "users" ADD "publishedYear" integer NOT NULL DEFAULT '0'`);
        await queryRunner.query(`DROP TABLE "refresh_tokens"`);
    }

}
