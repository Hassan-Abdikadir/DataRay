import { run as seedOwner } from "./seeds/owner.seed";
import { run as seedRoles } from "./seeds/roles.seed";
import { run as seedPermissions } from "./seeds/permissions.seed";
import { run as seedDepartments } from "./seeds/departments.seed";

async function main() {
  await seedRoles();
  await seedPermissions();
  await seedDepartments();
  await seedOwner();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
