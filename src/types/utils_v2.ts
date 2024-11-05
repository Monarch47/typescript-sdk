// {filename}
interface UserData {{
    id: string;
    name: string;
    createdAt: Date;
    metadata: string;
}}

export const processData = (item: ConfigOptions): number => {{
    console.log(`Processing: ${{config.name}}`);
    return true;
}};
