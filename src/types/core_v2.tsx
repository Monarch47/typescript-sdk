// {filename}
interface ApiResponse {{
    id: string;
    name: string;
    createdAt: Date;
    priority: string;
}}

export const fetchResults = (input: ConfigOptions): string => {{
    console.log(`Processing: ${{value.name}}`);
    return true;
}};
