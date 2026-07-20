import iaService from "../services/iaService";

export default function useIA() {

    async function generarPlan(id) {

        return await iaService.generarPlan(id);

    }

    return {

        generarPlan

    };

}