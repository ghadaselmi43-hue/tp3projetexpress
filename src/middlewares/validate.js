export function validate(schema, source) {

    return (req, res, next) => {

        const result = schema.safeParse(req[source]);

        if (!result.success) {

            return res.status(400).json({
                message: "Données invalides",
                errors: result.error.issues
            });
        }

        if (source === "body") {
            Object.assign(req.body, result.data);
        }

        next();
    };
}