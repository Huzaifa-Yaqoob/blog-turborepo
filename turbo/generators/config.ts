import { PlopTypes } from "@turbo/gen";

export default function generator(plop: PlopTypes.NodePlopAPI): void {
    plop.setGenerator("clone-next", {
        description: "Create a new Next.js app from the local template",
        prompts: [
            {
                type: "input",
                name: "name",
                message: "What is the name of the new app?",
            },
        ],
        actions: [
            {
                type: "addMany",
                // This targets your 'dead' template folder
                destination: "apps/{{name}}",
                base: "../../_templates/next-app",
                templateFiles: "../../_templates/next-app/**/*",
            },
            {
                type: "modify",
                path: "apps/{{name}}/package.json",
                pattern: /"name": ".*"/g,
                template: '"name": "{{name}}"',
            },
        ],
    });
}