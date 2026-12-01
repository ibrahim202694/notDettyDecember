import java.util.Scanner;

public class Uppercase {
    public static void main(String[] args) {

        Scanner input = new Scanner(System.in);

        System.out.print("Enter a string: ");
        String word = input.nextLine();

        String result = word.toUpperCase();

        System.out.println("Output: " + result);
    }
}
