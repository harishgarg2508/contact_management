import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedUniqueTag1754388142614 implements MigrationInterface {
    name = 'AddedUniqueTag1754388142614'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tag" ADD CONSTRAINT "UQ_6a9775008add570dc3e5a0bab7b" UNIQUE ("name")`);
        await queryRunner.query(`ALTER TABLE "contact" ADD CONSTRAINT "UQ_f9f62556c7092913f2a06975052" UNIQUE ("phone")`);
        await queryRunner.query(`ALTER TABLE "contact_tag" ADD CONSTRAINT "UQ_00ccbd58714f7f34d8e08f9f2c7" UNIQUE ("tagId", "contactId")`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "contact_tag" DROP CONSTRAINT "UQ_00ccbd58714f7f34d8e08f9f2c7"`);
        await queryRunner.query(`ALTER TABLE "contact" DROP CONSTRAINT "UQ_f9f62556c7092913f2a06975052"`);
        await queryRunner.query(`ALTER TABLE "tag" DROP CONSTRAINT "UQ_6a9775008add570dc3e5a0bab7b"`);
    }

}
