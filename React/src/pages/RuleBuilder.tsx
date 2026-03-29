import { useState } from "react";


type Operator = ">" | "<" | ">=" | "<=" | "!=" | "BETWEEN";
type LogicalOperator = "AND" | "OR";

interface Condition {
    id: string;
    field: string;
    operator: Operator;
    value: string;
    valueTo?: string;
}

interface Rule {
    id: string;
    conditionJoiner: LogicalOperator;
    conditions: Condition[];
}

interface RuleSet {
    ruleJoiner: LogicalOperator;
    rules: Rule[];
}

interface Props {
    condition: Condition;
    onChange: (updated: Condition) => void;
}



export const ConditionRow: React.FC<Props> = ({ condition, onChange }) => {
    return (
        <div className="flex gap-3 items-center bg-white p-3 rounded-lg shadow-sm">
            {/* Field */}
            <select
                className="border rounded px-3 py-2 text-sm"
                value={condition.field}
                onChange={e =>
                    onChange({ ...condition, field: e.target.value })
                }
            >
                <option value="">Select Field</option>
                <option value="age">Age</option>
                <option value="duty_hours">Duty Hours</option>
                <option value="no_of_years">No of Years</option>
            </select>

            {/* Operator */}
            <select
                className="border rounded px-3 py-2 text-sm"
                value={condition.operator}
                onChange={e =>
                    onChange({
                        ...condition,
                        operator: e.target.value as Operator,
                    })
                }
            >
                <option value=">">{`>`}</option>
                <option value="<">{`<`}</option>
                <option value=">=">{`>=`}</option>
                <option value="<=">{`<=`}</option>
                <option value="!=">{`!=`}</option>
                <option value="BETWEEN">Between</option>
            </select>

            {/* Value */}
            <input
                type="text"
                className="border rounded px-3 py-2 text-sm"
                placeholder="Value"
                value={condition.value}
                onChange={e =>
                    onChange({ ...condition, value: e.target.value })
                }
            />

            {condition.operator === "BETWEEN" && (
                <input
                    type="text"
                    className="border rounded px-3 py-2 text-sm"
                    placeholder="To"
                    value={condition.valueTo ?? ""}
                    onChange={e =>
                        onChange({ ...condition, valueTo: e.target.value })
                    }
                />
            )}
        </div>
    );
};





export default function RuleBuilder() {
    const [ruleSet, setRuleSet] = useState<RuleSet>({
        ruleJoiner: "OR",
        rules: [],
    });

    /* ---------- RULE ACTIONS ---------- */

    const addRule = () => {
        setRuleSet(prev => ({
            ...prev,
            rules: [
                ...prev.rules,
                {
                    id: crypto.randomUUID(),
                    conditionJoiner: "AND",
                    conditions: [],
                },
            ],
        }));
    };

    const deleteRule = (ruleId: string) => {
        setRuleSet(prev => ({
            ...prev,
            rules: prev.rules.filter(r => r.id !== ruleId),
        }));
    };

    /* ---------- CONDITION ACTIONS ---------- */

    const addCondition = (ruleId: string) => {
        setRuleSet(prev => ({
            ...prev,
            rules: prev.rules.map(rule =>
                rule.id === ruleId
                    ? {
                        ...rule,
                        conditions: [
                            ...rule.conditions,
                            {
                                id: crypto.randomUUID(),
                                field: "",
                                operator: ">",
                                value: "",
                            },
                        ],
                    }
                    : rule
            ),
        }));
    };

    const updateCondition = (
        ruleId: string,
        conditionId: string,
        updated: Partial<Condition>
    ) => {
        setRuleSet(prev => ({
            ...prev,
            rules: prev.rules.map(rule =>
                rule.id === ruleId
                    ? {
                        ...rule,
                        conditions: rule.conditions.map(c =>
                            c.id === conditionId ? { ...c, ...updated } : c
                        ),
                    }
                    : rule
            ),
        }));
    };

    const deleteCondition = (ruleId: string, conditionId: string) => {
        setRuleSet(prev => ({
            ...prev,
            rules: prev.rules.map(rule =>
                rule.id === ruleId
                    ? {
                        ...rule,
                        conditions: rule.conditions.filter(c => c.id !== conditionId),
                    }
                    : rule
            ),
        }));
    };

    // const generateSQLWithParams = (ruleSet: RuleSet) => {
    //     let paramIndex = 1;
    //     const params: Record<string, any> = {};

    //     const ruleQueries = ruleSet.rules.map(rule => {
    //         const conditions = rule.conditions.map(cond => {
    //             if (cond.operator === "BETWEEN") {
    //                 const p1 = `@p${paramIndex++}`;
    //                 const p2 = `@p${paramIndex++}`;
    //                 params[p1] = cond.value;
    //                 params[p2] = cond.valueTo;
    //                 return `${cond.field} BETWEEN ${p1} AND ${p2}`;
    //             }

    //             const p = `@p${paramIndex++}`;
    //             params[p] = cond.value;
    //             return `${cond.field} ${cond.operator} ${p}`;
    //         });

    //         return `(${conditions.join(` ${rule.conditionJoiner} `)})`;
    //     });

    //     return {
    //         query: `WHERE ${ruleQueries.join(` ${ruleSet.ruleJoiner} `)}`,
    //         params,
    //     };
    // };

    const generateSQL = (ruleSet: RuleSet) => {
        if (!ruleSet.rules.length) return "";

        const ruleQueries = ruleSet.rules.map(rule => {
            const conditions = rule.conditions.map(cond => {
                if (cond.operator === "BETWEEN") {
                    return `${cond.field} BETWEEN ${cond.value} AND ${cond.valueTo}`;
                }
                return `${cond.field} ${cond.operator} ${cond.value}`;
            });

            return `(${conditions.join(` ${rule.conditionJoiner} `)})`;
        });

        return `WHERE ${ruleQueries.join(` ${ruleSet.ruleJoiner} `)}`;
    };

    /* ---------- SAVE ---------- */

    const handleSave = () => {
        const result = generateSQL(ruleSet);
        console.log("SQL:", result);
    };

    /* ---------- UI ---------- */

    return (
        <div className="min-h-screen bg-sky-50 p-6">
            <div className="max-w-5xl mx-auto space-y-6">

                {/* RULE JOINER */}
                <div className="flex items-center gap-3">
                    <span className="text-slate-700 font-medium">Combine Rules By</span>
                    <select
                        className="border rounded px-3 py-2"
                        value={ruleSet.ruleJoiner}
                        onChange={e =>
                            setRuleSet(prev => ({
                                ...prev,
                                ruleJoiner: e.target.value as LogicalOperator,
                            }))
                        }
                    >
                        <option value="AND">AND</option>
                        <option value="OR">OR</option>
                    </select>
                </div>

                {/* RULES */}
                {ruleSet.rules.map(rule => (
                    <div
                        key={rule.id}
                        className="bg-white border border-sky-200 rounded-xl p-4 space-y-4 shadow-sm"
                    >
                        {/* Rule Header */}
                        <div className="flex justify-between items-center">
                            <select
                                className="border rounded px-3 py-2"
                                value={rule.conditionJoiner}
                                onChange={e =>
                                    setRuleSet(prev => ({
                                        ...prev,
                                        rules: prev.rules.map(r =>
                                            r.id === rule.id
                                                ? {
                                                    ...r,
                                                    conditionJoiner:
                                                        e.target.value as LogicalOperator,
                                                }
                                                : r
                                        ),
                                    }))
                                }
                            >
                                <option value="AND">AND</option>
                                <option value="OR">OR</option>
                            </select>

                            <button
                                onClick={() => deleteRule(rule.id)}
                                className="text-red-600 text-sm hover:text-red-800"
                            >
                                Delete Rule
                            </button>
                        </div>

                        {/* CONDITIONS */}
                        {rule.conditions.map(cond => (
                            <div
                                key={cond.id}
                                className="flex gap-3 items-center"
                            >
                                <select
                                    className="border rounded px-3 py-2"
                                    value={cond.field}
                                    onChange={e =>
                                        updateCondition(rule.id, cond.id, {
                                            field: e.target.value,
                                        })
                                    }
                                >
                                    <option value="">Field</option>
                                    <option value="age">Age</option>
                                    <option value="duty_hours">Duty Hours</option>
                                    <option value="no_of_years">No of Years</option>
                                </select>

                                <select
                                    className="border rounded px-3 py-2"
                                    value={cond.operator}
                                    onChange={e =>
                                        updateCondition(rule.id, cond.id, {
                                            operator: e.target.value as Operator,
                                        })
                                    }
                                >
                                    <option value=">">{`>`}</option>
                                    <option value="<">{`<`}</option>
                                    <option value=">=">{`>=`}</option>
                                    <option value="<=">{`<=`}</option>
                                    <option value="!=">{`!=`}</option>
                                    <option value="BETWEEN">Between</option>
                                </select>

                                <input
                                    className="border rounded px-3 py-2"
                                    placeholder="Value"
                                    value={cond.value}
                                    onChange={e =>
                                        updateCondition(rule.id, cond.id, {
                                            value: e.target.value,
                                        })
                                    }
                                />

                                {cond.operator === "BETWEEN" && (
                                    <input
                                        className="border rounded px-3 py-2"
                                        placeholder="To"
                                        value={cond.valueTo ?? ""}
                                        onChange={e =>
                                            updateCondition(rule.id, cond.id, {
                                                valueTo: e.target.value,
                                            })
                                        }
                                    />
                                )}

                                <button
                                    onClick={() => deleteCondition(rule.id, cond.id)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    ✕
                                </button>
                            </div>
                        ))}

                        <button
                            onClick={() => addCondition(rule.id)}
                            className="text-sky-600 text-sm hover:text-sky-800"
                        >
                            + Add Condition
                        </button>
                    </div>
                ))}

                {/* ACTIONS */}
                <div className="flex gap-4">
                    <button
                        onClick={addRule}
                        className="bg-white border border-sky-300 text-sky-700 px-4 py-2 rounded-lg"
                    >
                        + Add Rule
                    </button>

                    <button
                        onClick={handleSave}
                        className="bg-sky-600 text-white px-6 py-2 rounded-lg hover:bg-sky-700"
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}
