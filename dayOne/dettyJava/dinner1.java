public class BackToSenderLogistics {
    public static int calculateWage(int deliveries) {
        int basePay = 5000;
        int amountPerParcel;

        if (deliveries < 50) {
            amountPerParcel = 160;
        }
        else if (deliveries >= 50 && deliveries <= 59) {
            amountPerParcel = 200;
        }
        else if (deliveries >= 60 && deliveries <= 69) {
            amountPerParcel = 250;
        }
        else {
            amountPerParcel = 500;
        }
        int wage = (deliveries * amountPerParcel) + basePay;

        return wage;
    }
    public static void main(String[] args) {
        System.out.println(calculateWage(80));
        System.out.println(calculateWage(25));
        System.out.println(calculateWage(65));
    }
}
