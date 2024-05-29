import {MigrationInterface, QueryRunner} from "typeorm";

export class update1716827138657 implements MigrationInterface {
    name = 'update1716827138657'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "operator" ADD "buyerId" integer`);
        await queryRunner.query(`ALTER TABLE "operator" ADD CONSTRAINT "UQ_ca6bdfbf53a9822a9f20999d1f3" UNIQUE ("buyerId")`);
        await queryRunner.query(`ALTER TABLE "buyer" ADD "createAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "buyer" ADD "updateAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()`);
        await queryRunner.query(`ALTER TABLE "operator" DROP COLUMN "email"`);
        await queryRunner.query(`ALTER TABLE "operator" ADD "email" character varying(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "operator" DROP COLUMN "password"`);
        await queryRunner.query(`ALTER TABLE "operator" ADD "password" character varying(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "operator" DROP COLUMN "role"`);
        await queryRunner.query(`ALTER TABLE "operator" ADD "role" character varying(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE "operator" ADD CONSTRAINT "FK_ca6bdfbf53a9822a9f20999d1f3" FOREIGN KEY ("buyerId") REFERENCES "buyer"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "operator" DROP CONSTRAINT "FK_ca6bdfbf53a9822a9f20999d1f3"`);
        await queryRunner.query(`ALTER TABLE "operator" DROP COLUMN "role"`);
        await queryRunner.query(`ALTER TABLE "operator" ADD "role" text NOT NULL`);
        await queryRunner.query(`ALTER TABLE "operator" DROP COLUMN "password"`);
        await queryRunner.query(`ALTER TABLE "operator" ADD "password" text NOT NULL`);
        await queryRunner.query(`ALTER TABLE "operator" DROP COLUMN "email"`);
        await queryRunner.query(`ALTER TABLE "operator" ADD "email" text NOT NULL`);
        await queryRunner.query(`ALTER TABLE "buyer" DROP COLUMN "updateAt"`);
        await queryRunner.query(`ALTER TABLE "buyer" DROP COLUMN "createAt"`);
        await queryRunner.query(`ALTER TABLE "operator" DROP CONSTRAINT "UQ_ca6bdfbf53a9822a9f20999d1f3"`);
        await queryRunner.query(`ALTER TABLE "operator" DROP COLUMN "buyerId"`);
    }

}
