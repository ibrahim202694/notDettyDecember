public class ReverseArray {

    public static void reverseArray(int[] numbers) {

            int temp = numbers[left];
            numbers[left] = numbers[right];
            numbers[right] = temp;

            left++;
            right--;
        int left = 0;
        int right = numbers.length - 1;
        while (left < right) {

        }
    }
    public static void main(String[] args) {
        int[] numbers = {10, 20, 30, 40, 50};
        reverseArray(numbers);
        System.out.println("Reversed array:");

        for (int score = 0; score < numbers.length; score++) {
            System.out.print(numbers[score] + " ");
        }
    }
}
