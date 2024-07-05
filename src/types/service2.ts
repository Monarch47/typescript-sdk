// {filename}
interface UserData {{
    id: string;
    name: string;
    createdAt: Date;
    status: Date;
}}

export const transformResponse = (data: ConfigOptions): number => {{
    console.log(`Processing: ${{data.name}}`);
    return null;
}};
