import {MigrationInterface, QueryRunner} from "typeorm";

export class inicio1716476668391 implements MigrationInterface {
    name = 'inicio1716476668391'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "buyer" ("id" SERIAL NOT NULL, "nombre" character varying(255) NOT NULL, "apellido" character varying(255) NOT NULL, "telefono" integer NOT NULL, CONSTRAINT "UQ_26d89d2a8979d88dfbe8f1d886a" UNIQUE ("nombre"), CONSTRAINT "UQ_cbeeeed026f451f6a898ed93f14" UNIQUE ("apellido"), CONSTRAINT "PK_0480fc3c7289846a31b8e1bc503" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "operator" ("id" SERIAL NOT NULL, "email" text NOT NULL, "password" text NOT NULL, "role" text NOT NULL, "createAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updateAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_8b950e1572745d9f69be7748ae8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "category" ("id" SERIAL NOT NULL, "nombre" character varying(255) NOT NULL, CONSTRAINT "UQ_8c822438032e7cf019ccc97ef6e" UNIQUE ("nombre"), CONSTRAINT "PK_9c4e4a89e3674fc9f382d733f03" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "order" ("id" SERIAL NOT NULL, "createAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "Operator" character varying NOT NULL, "products" character varying NOT NULL, CONSTRAINT "PK_1031171c13130102495201e3e20" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "manufacturer" ("id" SERIAL NOT NULL, "nombre" character varying(255) NOT NULL, "direccion" text NOT NULL, "email" text NOT NULL, "imagen" character varying NOT NULL, "createAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updateAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_b9093c73eeb1868cb351e957d7f" UNIQUE ("nombre"), CONSTRAINT "PK_81fc5abca8ed2f6edc79b375eeb" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "product" ("id" SERIAL NOT NULL, "nombre" character varying(255) NOT NULL, "descripcion" text NOT NULL, "precio" integer NOT NULL, "stock" integer NOT NULL, "origen" character varying NOT NULL, "imagen" character varying NOT NULL, "createAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updateAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "UQ_3e19737dc998ffcb41254eb7d49" UNIQUE ("nombre"), CONSTRAINT "PK_bebc9158e480b949565b4dc7a82" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "product"`);
        await queryRunner.query(`DROP TABLE "manufacturer"`);
        await queryRunner.query(`DROP TABLE "order"`);
        await queryRunner.query(`DROP TABLE "category"`);
        await queryRunner.query(`DROP TABLE "operator"`);
        await queryRunner.query(`DROP TABLE "buyer"`);
    }

}
