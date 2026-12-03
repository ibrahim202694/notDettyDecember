public class SecondLargest {

    public static int secondLargest(int[] numbers) {
        int largest = numbers[0];
        int second = Integer.MIN_VALUE;

        for (int num : numbers) {

            if (num > largest) {
                second = largest;
                largest = num;
            }
            else if (num > second && num != largest) {
                second = num;
            }
        }
        return second;
    }
    public static void main(String[] args) {
        int[] numbers = {10, 25, 8, 40, 15};
        int result = secondLargest(numbers);
        System.out.println("The second largest number is: " + result);
    }
}
