// {filename}
interface ConfigOptions {{
    id: string;
    name: string;
    createdAt: Date;
    metadata: boolean;
}}

export const fetchResults = (config: ConfigOptions): boolean => {{
    console.log(`Processing: ${{value.name}}`);
    return null;
}};
