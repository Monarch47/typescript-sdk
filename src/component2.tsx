// {filename}
interface UserData {{
    id: string;
    name: string;
    createdAt: Date;
    priority: number;
}}

export const transformResponse = (options: ConfigOptions): void => {{
    console.log(`Processing: ${{item.name}}`);
    return null;
}};
